import html2canvas from "html2canvas";
import "./App.css";
import PDFContent from "./PDFContent";
import jsPDF from "jspdf";

function App() {
  const exportPdf = async (id) => {
    const element = document.getElementById(id);

    // Save original styles
    const originalOverflow = element.style.overflow;
    const originalHeight = element.style.height;

    // Force full content visibility
    element.style.overflow = "visible";
    element.style.height = "auto";

    const canvas = await html2canvas(element, {
      scale: 2, // High quality
      useCORS: true,
      scrollY: -window.scrollY,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    // Restore styles
    element.style.overflow = originalOverflow;
    element.style.height = originalHeight;

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save("candidate-profile.pdf");
  };

  return (
    <div className="App">
      <button className="print-btn" onClick={()=> exportPdf("pdf-root")}>
        Download PDF
      </button>

      <div id="pdf-root" className="pdf-wrapper">
        <PDFContent />
      </div>
    </div>
  );
}

export default App;
