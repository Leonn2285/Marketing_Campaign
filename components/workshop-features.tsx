import { Heart, Users, Palette, Gift } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Gây Quỹ Từ Thiện",
    description:
      "Toàn bộ doanh thu từ sự kiện sẽ được dùng để hỗ trợ người dân vùng bão lũ đang gặp khó khăn.",
  },
  {
    icon: Palette,
    title: "Sáng Tạo Có Ý Nghĩa",
    description: "Tạo ra vòng tay handmade độc đáo trong khi lan tỏa tình yêu thương đến những người cần giúp đỡ.",
  },
  {
    icon: Users,
    title: "Không Khí Ấm Cúng",
    description: "Workshop diễn ra tại quán cà phê tại TP.HCM với không gian thân mật, tối đa 20 người.",
  },
  {
    icon: Gift,
    title: "Trọn Gói Tiện Lợi",
    description: "Giá vé đã bao gồm nước uống và toàn bộ nguyên vật liệu. Ưu đãi đặc biệt cho cặp đôi!",
  },
]

export function WorkshopFeatures() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl mb-4">Tại Sao Nên Tham Gia?</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            Một buổi workshop ý nghĩa kết hợp giữa sáng tạo nghệ thuật và hành động thiện nguyện. 
            Mỗi vé bạn mua là một phần đóng góp vào việc giúp đỡ đồng bào vùng bão lũ.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 transition-all hover:shadow-lg hover:border-primary/50"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            <img
              src="/person-making-beaded-bracelet-close-up-hands.jpg"
              alt="Quá trình làm vòng tay"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            <img
              src="/colorful-beads-and-jewelry-making-supplies-organiz.jpg"
              alt="Vật liệu thủ công"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            <img
              src="/finished-handmade-bracelets-displayed-beautifully.jpg"
              alt="Vòng tay hoàn thành"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
