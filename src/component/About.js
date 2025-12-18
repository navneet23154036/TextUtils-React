 
 /*export default function About(props) {

   
    let myStyle = {
        color: props.mode ==='dark'?'white':'#042743',
        backgroundColor: props.mode ==='dark'?'rgb(36 74 104)':'white', 
    }
    
    return (
        <div className="container">
            <h1 className="my-3" style={{color: props.mode ==='dark'?'white':'#042743'}}>About Us</h1>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    <strong>Analyze Your text </strong>
                    </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={myStyle}>
                    Textutils gives you a way to analyze your text quickly and efficiently. Be it word count, character count or 

                    </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    <strong>Free to use </strong>
                    </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={myStyle}>
                    TextUtils is a free character counter tool that provides instant character count & word count statistics for a given text. TextUtils reports the number of words and characters. Thus it is suitable for writing text with word/ character limit.
                    </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingThree">
                    <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    <strong>Browser Compatible </strong>
                    </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                    <div className="accordion-body" style={myStyle}>
                    This word counter software works in any web browsers such as Chrome, Firefox, Internet Explorer, Safari, Opera. It suits to count characters in facebook, blog, books, excel document, pdf document, essays, etc.

                    </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
*/
   import React from "react";

export default function About({ mode }) {
  const isDark = mode === "dark";

  const pageStyle = {
    color: isDark ? "white" : "#0f172a",
  };

  const accordionStyle = {
    backgroundColor: isDark ? "#020617" : "white",
    color: isDark ? "white" : "#0f172a",
    borderRadius: "12px",
  };

  const headerStyle = {
    backgroundColor: isDark ? "#020617" : "#f8fafc",
    color: isDark ? "white" : "#0f172a",
  };

  return (
    <div className="container my-5" style={pageStyle}>
      {/* 🔹 PAGE HEADER */}
      <div className="text-center mb-5" >
        <h1 className="fw-bold">About TextUtils</h1>
        <p className="text-muted"  >
          A powerful text utility app for writers, students & developers
        </p>
      </div>

      {/* 🔹 ACCORDION */}
      <div className="accordion shadow-lg" id="aboutAccordion">

        {/* 🔹 ITEM 1 */}
        <div className="accordion-item border-0 mb-3" style={accordionStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              style={headerStyle}
              data-bs-toggle="collapse"
              data-bs-target="#analyzeText"
            >
               Analyze Your Text
            </button>
          </h2>
          <div
            id="analyzeText"
            className="accordion-collapse collapse show"
            data-bs-parent="#aboutAccordion"
          >
           <div className="accordion-body">
            TextUtils helps you analyze your text instantly — word count, character count, sentence count, and estimated reading time, all in one place. 
            Whether you are writing essays, articles, or code documentation, TextUtils provides accurate and fast analysis.

            <ul className="mt-2">
                <li>✅ Count words, characters, and sentences in real-time.</li>
                <li>✅ Estimate reading time to optimize content for your audience.</li>
                <li>✅ Detect and remove extra spaces to clean up your text.</li>
                <li>✅ Capitalize sentences or convert text to uppercase/lowercase instantly.</li>
                <li>✅ Listen to your text with the built-in text-to-speech feature for proofreading.</li>
            </ul>

            <p className="mt-2">
                With TextUtils, analyzing your text becomes **fast, reliable, and effortless**, helping you write more efficiently and improve the readability of your content.
            </p>
            </div>

          </div>
        </div>

        {/* 🔹 ITEM 2 */}
        <div className="accordion-item border-0 mb-3" style={accordionStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={headerStyle}
              data-bs-toggle="collapse"
              data-bs-target="#freeUse"
            >
               Free & Easy to Use
            </button>
          </h2>
          <div
            id="freeUse"
            className="accordion-collapse collapse"
            data-bs-parent="#aboutAccordion"
          >
            <div className="accordion-body">
            TextUtils is completely free and requires no sign-up or subscription, making it instantly accessible to anyone. 
            Whether you are a student, blogger, developer, or content writer, TextUtils provides fast and reliable text processing tools.

            <ul className="mt-2">
                <li>✅ No account required – start using it immediately.</li>
                <li>✅ Supports multiple text transformations: uppercase, lowercase, capitalize, remove spaces, copy & speak.</li>
                <li>✅ Ideal for homework, blog posts, essays, coding projects, or professional reports.</li>
                <li>✅ Works on both small and large texts efficiently.</li>
                <li>✅ Safe and private – your text stays local in your browser.</li>
            </ul>

            <p className="mt-2">
                With TextUtils, you get a **powerful, fast, and accessible text utility** for free — no hidden fees, no distractions, just simple and effective tools to improve your writing workflow.
            </p>
            </div>

          </div>
        </div>

        {/* 🔹 ITEM 3 */}
        <div className="accordion-item border-0" style={accordionStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={headerStyle}
              data-bs-toggle="collapse"
              data-bs-target="#browserSupport"
            >
               Works Everywhere
            </button>
          </h2>
          <div
            id="browserSupport"
            className="accordion-collapse collapse"
            data-bs-parent="#aboutAccordion"
          >
           <div className="accordion-body">
            Fully compatible with all modern browsers including Chrome, Firefox, Edge, Safari, and Opera. 
            TextUtils works seamlessly on **desktop, laptop, tablet, and mobile devices**, adapting to different screen sizes automatically.

            <ul className="mt-2">
                <li>✅ No plugins or extensions required – just open in your browser.</li>
                <li>✅ Optimized for both **light and dark modes**.</li>
                <li>✅ Supports fast text editing and analysis on low-end devices.</li>
                <li>✅ Handles large amounts of text without lag.</li>
                <li>✅ Works offline once the page is loaded (PWA friendly).</li>
            </ul>

            <p className="mt-2">
                Whether you're writing essays, coding, blogging, or preparing reports, TextUtils ensures a smooth and responsive experience on any device or browser.
            </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

