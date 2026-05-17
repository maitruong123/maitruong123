import { SectionTitle } from "@/components/section-title";

const services = [
  "Thiết kế cơ khí",
  "Gia công CNC",
  "Jig & Fixture",
  "Automation System",
  "Tủ điện & điều khiển"
];

const workflow = ["Tiếp nhận", "Thiết kế", "Gia công", "Lắp ráp", "Kiểm tra", "Bàn giao", "Hỗ trợ"];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid tech-grid opacity-30" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-dark/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="font-semibold tracking-widest text-accent">NOVARA</span>
          <button className="rounded-full bg-primary px-5 py-2 text-sm font-medium transition hover:bg-accent hover:text-dark">
            Nhận tư vấn
          </button>
        </nav>
      </header>

      <section className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div className="space-y-6">
          <p className="text-accent">INDUSTRIAL TECH PREMIUM</p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">Design Automation Solution</h1>
          <p className="text-steel">Giải pháp tự động hóa toàn diện cho nhà máy thông minh.</p>
          <ul className="space-y-2 text-steel">
            <li>✓ High Precision</li>
            <li>✓ Smart Factory</li>
            <li>✓ Industry 4.0</li>
          </ul>
          <div className="flex gap-3">
            <button className="rounded-full bg-accent px-5 py-2 font-semibold text-dark shadow-glow">Nhận tư vấn</button>
            <button className="rounded-full border border-white/20 px-5 py-2">Xem dự án</button>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-8 shadow-glow">
          <div className="aspect-video rounded-xl border border-accent/30 bg-gradient-to-br from-primary/30 to-accent/10 p-4">
            <p className="text-sm text-steel">Robot Arm / HUD / Video placeholder</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <SectionTitle eyebrow="Services" title="Năng lực cốt lõi" description="5 nhóm dịch vụ chính cho hệ sinh thái nhà máy thông minh." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service} className="glass-card rounded-xl p-5 transition hover:border-accent/70 hover:shadow-glow">
              <h3 className="text-lg font-medium">{service}</h3>
              <p className="mt-2 text-sm text-steel">Giải pháp tối ưu hiệu suất, độ chính xác và khả năng mở rộng hệ thống.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <SectionTitle eyebrow="Workflow" title="Quy trình 7 bước" description="Chuẩn triển khai rõ ràng từ tư vấn đến hỗ trợ sau bàn giao." />
        <ol className="grid gap-3 md:grid-cols-4">
          {workflow.map((step, index) => (
            <li key={step} className="glass-card rounded-xl p-4 text-sm text-steel">
              <span className="mb-2 block text-accent">0{index + 1}</span>
              <p className="text-white">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
