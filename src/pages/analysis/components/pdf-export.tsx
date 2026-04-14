import { Download } from 'lucide-react';
import { Button } from 'antd';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface PdfExportProps {
  targetId: string;
  filename?: string;
}

export const PdfExport = ({ targetId, filename = 'analysis-report' }: PdfExportProps) => {
  const handleExport = async () => {
    try {
      const element = document.getElementById(targetId);
      if (!element) {
        console.error('未找到目标元素');
        return;
      }

      // 使用html2canvas将DOM转换为canvas
      const canvas = await html2canvas(element, {
        scale: 2, // 提高清晰度
        logging: false,
        useCORS: true,
      });

      // 获取canvas的尺寸
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // 创建PDF (A4尺寸: 210mm x 297mm)
      const pdfWidth = 210;
      const pdfHeight = (imgHeight * pdfWidth) / imgWidth;

      // 创建jsPDF实例
      const pdf = new jsPDF('p', 'mm', 'a4');

      // 添加图片到PDF
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

      // 保存PDF
      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('PDF导出失败:', error);
    }
  };

  return (
    <Button
      type="primary"
      icon={<Download size={16} />}
      onClick={handleExport}
    >
      导出PDF
    </Button>
  );
};

export default PdfExport;
