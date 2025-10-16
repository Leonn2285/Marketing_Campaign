import { Sparkles } from "lucide-react"

export function WorkshopHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/30 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Sparkles className="h-4 w-4" />
              <span>Gây Quỹ Hỗ Trợ Bão Lũ</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
              Tự Tay Làm
              <span className="block text-primary mt-2">Vòng Tay Handmade</span>
            </h1>

            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Tham gia workshop làm vòng tay handmade và đóng góp vào quỹ hỗ trợ người dân vùng bão lũ. 
              Mỗi vé tham gia là một phần đóng góp ý nghĩa giúp đỡ những người đang gặp khó khăn. 
              Cùng nhau tạo nên những sản phẩm đẹp và lan tỏa yêu thương!
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Workshop 3 Giờ</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Bao Gồm Nước Uống & Vật Liệu</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Giảm Giá Cho Cặp Đôi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Tại Một Quán Cà Phê Trên Địa Bàn TP.HCM</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted shadow-2xl">
              <img
                src="/colorful-handmade-beaded-bracelets-on-wooden-table.jpg"
                alt="Vòng tay handmade"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
