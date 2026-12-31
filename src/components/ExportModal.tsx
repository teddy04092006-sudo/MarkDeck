export default function ExportModal({onHtml,onMd,onPdf,onClose}:{onHtml:()=>void;onMd:()=>void;onPdf:()=>void;onClose:()=>void}){
 return <div className="fixed inset-0 z-10 grid place-items-center bg-black/70" onClick={onClose}><div className="flex w-72 flex-col gap-2 rounded-lg border border-slate-600 bg-[#0d1117] p-5" onClick={e=>e.stopPropagation()}>
  <h2>Xuất slide</h2><button className="btn" onClick={onHtml}>Tải HTML (chạy offline)</button><button className="btn" onClick={onPdf}>In / Lưu thành PDF</button><button className="btn" onClick={onMd}>Tải Markdown</button><button className="btn" onClick={onClose}>Đóng</button></div></div>
}
