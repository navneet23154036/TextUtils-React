import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState('');
          
    const [search, setSearch] = useState("");
   const [replace, setReplace] = useState("");

// Escape regex to avoid crashes
  const escapeRegExp = (str) =>
    str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const highlightedText =
    search.trim() === ""
      ? text
      : text.replace(
          new RegExp(`(${escapeRegExp(search)})`, "gi"),
          "<mark>$1</mark>"
        );

              const handleReplace = () => {
        if (!search) {
          props.showAlert("Please enter text to search", "warning");
          return;
        }

        const newText = text.replaceAll(search, replace);
        setText(newText);
        props.showAlert("Text replaced successfully", "success");
      };
   
            const handleDownload = () => {
        if (!text) return;

        const element = document.createElement("a");
        const file = new Blob([text], { type: "text/plain" });

        element.href = URL.createObjectURL(file);
        element.download = "textutils.txt";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        props.showAlert("File downloaded", "success");
      };





  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("convert to uppercase!" , "success")
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
   props.showAlert("Converted to lowercase!", "success");

  };
   
  const handleClearClick = () => {
  setText('');
   props.showAlert("Text clear!" , "success")
  };
 const handleCopyClick = () => {
  navigator.clipboard.writeText(text);
  
   props.showAlert("Text copied to clipboard!", "success")
};

const handleExtraSpaces = () => {
  let newText = text.split(/\s+/).join(" ");
  setText(newText);
  props.showAlert("Extra spaces removed", "success");
};

const handleCapitalizeClick = () => {
  let newText = text
    .toLowerCase()
    .split(" ")
    .map(word =>
      word ? word[0].toUpperCase() + word.slice(1) : ""
    )
    .join(" ");

  setText(newText);
  props.showAlert("First letter capitalized", "success");

};
const handleSpeakClick = () => {
  if (text.trim().length === 0) return;

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";       // you can change language
  speech.rate = 1;             // speed (0.5–2)
  speech.pitch = 1;            // voice pitch

  window.speechSynthesis.speak(speech);
  props.showAlert("Now listening to your text", "success");
};

const handleStopClick = () => {
  window.speechSynthesis.cancel();
  props.showAlert("Listening has been stopped", "warning");

};


  
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  
  const wordCount = text.trim() === ""
    ? 0
    : text.trim().split(/\s+/).length;

  
  const sentenceCount = text.trim() === ""
    ? 0
    : text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;

  return (
    <>
  <div className="container my-4">
  <div
    className="card shadow-lg p-4"
    style={{
      backgroundColor: props.mode === "dark" ? "#1e293b" : "white",
      color: props.mode === "dark" ? "white" : "black",
      borderRadius: "16px"
    }}
  >
    <h2 className="mb-3 text-center">{props.heading}</h2>

    <textarea
      className="form-control mb-3"
      value={text}
      onChange={handleOnChange}
      rows="7"
      placeholder="Enter your text here..."
      style={{
        backgroundColor: props.mode === "dark" ? "#334155" : "white",
        color: props.mode === "dark" ? "white" : "black",
        borderRadius: "12px"
      }}
     />

        <input
        type="text"
        className="form-control mb-2"
        placeholder="Search text..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Replace with..."
        value={replace}
        onChange={(e) => setReplace(e.target.value)}
      />


    <div className="d-flex flex-wrap gap-2 justify-content-center">
      <button className="btn btn-primary" onClick={handleUpClick}>UPPERCASE</button>
      <button className="btn btn-primary" onClick={handleLoClick}>lowercase</button>
      <button className="btn btn-warning" onClick={handleExtraSpaces}>Remove Spaces</button>
      <button className="btn btn-info" onClick={handleCapitalizeClick}>Capitalize</button>
      <button className="btn btn-success" onClick={handleCopyClick}>Copy</button>
      <button className="btn btn-success" onClick={handleSpeakClick} disabled={!text}>🔊 Listen</button>
      <button className="btn btn-danger" onClick={handleStopClick}>🔇 Stop</button>
      <button className="btn btn-secondary" onClick={handleClearClick}>Clear</button>       
      <button className="btn btn-dark" onClick={handleReplace}>Replace</button>
      <button className="btn btn-outline-primary" onClick={handleDownload}>Download</button>
 
    </div>
  </div>
</div>
      <div className ="container my-3 mb-5 pt-3 pb-5 shadow rounded " style={{ color: props.mode === 'dark' ? 'white' : 'black'}}>
        <h2>Your text summary</h2>

        <p>
          Words: <strong>{wordCount}</strong> | 
          Characters: <strong>{text.length}</strong> | 
          Sentences: <strong>{sentenceCount}</strong>
        </p>

        <p>{(0.008 * wordCount).toFixed(2)} Minutes read</p>
 
<h4>Preview</h4>

<div
  style={{
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    padding: "12px",
    borderRadius: "10px",
    backgroundColor: props.mode === "dark" ? "#0f172a" : "#f8fafc",
    color: props.mode === "dark" ? "white" : "black",
    minHeight: "80px"
  }}
  dangerouslySetInnerHTML={{
    __html: highlightedText || "Nothing to preview"
  }}
/>
 
      </div>
    </>
  );
}

 



