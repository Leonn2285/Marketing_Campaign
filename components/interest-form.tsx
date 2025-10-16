"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar, CheckCircle2 } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"

export function InterestForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    preferredDate: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Lưu dữ liệu vào Supabase
      const { data, error } = await supabase
        .from('workshop_registrations')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            phone_number: formData.phoneNumber,
            preferred_date: formData.preferredDate,
          }
        ])
        .select()

      if (error) {
        console.error('Supabase error:', error)
        toast.error('Có lỗi xảy ra khi gửi đăng ký. Vui lòng thử lại!')
        setIsSubmitting(false)
        return
      }

      console.log("Form submitted successfully:", data)
      toast.success('Đăng ký thành công!')
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Có lỗi xảy ra. Vui lòng thử lại!')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="rounded-2xl bg-card border border-border p-8 md:p-12 text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent mb-6">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Cảm Ơn Bạn Đã Chung Tay!</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Chúng tôi đã nhận được thông tin đăng ký của bạn. Đội ngũ tổ chức sẽ liên hệ với bạn sớm
                qua email <span className="font-medium text-foreground">{formData.email}</span> và số điện thoại <span className="font-medium text-foreground">{formData.phoneNumber}</span> để xác nhận chi tiết về 
                giá vé, địa điểm quán cà phê và thông tin workshop ngày <span className="font-medium text-foreground">{formData.preferredDate} tháng 11</span>.
                Cảm ơn bạn đã đồng hành cùng chúng tôi trong hành trình ý nghĩa này!
              </p>
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  setFormData({ fullName: "", email: "", phoneNumber: "", preferredDate: "" })
                }}
                variant="outline"
              >
                Gửi Đăng Ký Khác
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-4">
              <Calendar className="h-4 w-4" />
              <span>18, 19 & 20 Tháng 11</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl mb-4">Đăng Ký Tham Gia</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Đăng ký quan tâm và chúng tôi sẽ liên hệ để xác nhận giá vé, địa điểm và thông tin chi tiết workshop. 
              Có ưu đãi đặc biệt cho nhóm 2 người!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-card border border-border p-8 md:p-10 shadow-lg">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-base font-medium">
                  Họ và Tên
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Nhập họ và tên của bạn"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Nhập email của bạn"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="text-base font-medium">
                  Số Điện Thoại
                </Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="Nhập số điện thoại của bạn"
                  value={formData.phoneNumber}
                  onChange={(e) => handleChange("phoneNumber", e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">Ngày Workshop Ưa Thích</Label>
                <RadioGroup
                  value={formData.preferredDate}
                  onValueChange={(value) => handleChange("preferredDate", value)}
                  required
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <RadioGroupItem value="18" id="nov18" />
                    <Label htmlFor="nov18" className="flex-1 cursor-pointer text-base font-normal">
                      <span className="font-medium">Thứ Hai, 18 Tháng 11</span>
                      <span className="block text-sm text-muted-foreground">2:00 chiều - 5:00 chiều</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <RadioGroupItem value="19" id="nov19" />
                    <Label htmlFor="nov19" className="flex-1 cursor-pointer text-base font-normal">
                      <span className="font-medium">Thứ Ba, 19 Tháng 11</span>
                      <span className="block text-sm text-muted-foreground">2:00 chiều - 5:00 chiều</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <RadioGroupItem value="20" id="nov20" />
                    <Label htmlFor="nov20" className="flex-1 cursor-pointer text-base font-normal">
                      <span className="font-medium">Thứ Tư, 20 Tháng 11</span>
                      <span className="block text-sm text-muted-foreground">2:00 chiều - 5:00 chiều</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" size="lg" className="w-full h-12 text-base font-medium" disabled={isSubmitting}>
                {isSubmitting ? "Đang Gửi..." : "Đăng Ký Quan Tâm"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
