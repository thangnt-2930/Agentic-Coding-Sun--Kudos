import type { Locale } from "@/libs/i18n/login-translations";

export type AwardsTranslations = {
  sectionCaption: string;
  sectionTitle: string;
  prizeCountLabel: string;
  prizeValueLabel: string;
  prizeDetailLink: string;
  awardTopTalentFullDesc: string;
  awardTopProjectFullDesc: string;
  awardTopProjectLeaderFullDesc: string;
  awardBestManagerFullDesc: string;
  awardSignatureCreatorFullDesc: string;
  awardMvpFullDesc: string;
};

export const awardsTranslations: Record<Locale, AwardsTranslations> = {
  vi: {
    sectionCaption: "Sun* annual awards 2025",
    sectionTitle: "Hệ thống giải thưởng SAA 2025",
    prizeCountLabel: "Số lượng giải thưởng:",
    prizeValueLabel: "Giá trị giải thưởng:",
    prizeDetailLink: "Chi tiết giải thưởng",
    awardTopTalentFullDesc:
      "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc nhất trên mọi phương diện. Đây là những người đã thể hiện năng lực vượt trội, đóng góp tích cực vào sự phát triển của tổ chức và truyền cảm hứng cho đồng nghiệp xung quanh.",
    awardTopProjectFullDesc:
      "Giải thưởng Top Project tôn vinh những dự án xuất sắc nhất đã mang lại giá trị vượt trội cho khách hàng và tổ chức. Các dự án được đánh giá dựa trên chất lượng sản phẩm, hiệu quả vận hành và sự hài lòng của khách hàng.",
    awardTopProjectLeaderFullDesc:
      "Giải thưởng Top Project Leader vinh danh những trưởng dự án xuất sắc nhất đã dẫn dắt đội ngũ đạt được kết quả vượt mong đợi, thể hiện khả năng lãnh đạo và quản lý dự án hiệu quả.",
    awardBestManagerFullDesc:
      "Giải thưởng Best Manager tôn vinh người quản lý xuất sắc nhất đã xây dựng và phát triển đội ngũ, tạo ra môi trường làm việc tích cực và đóng góp vào chiến lược phát triển của tổ chức.",
    awardSignatureCreatorFullDesc:
      "Giải thưởng Signature 2025 - Creator vinh danh cá nhân hoặc tập thể có sáng kiến đột phá, tạo ra giá trị mới và khác biệt cho Sun* trong năm 2025.",
    awardMvpFullDesc:
      "Giải thưởng MVP (Most Valuable Person) vinh danh cá nhân có đóng góp giá trị nhất cho tổ chức, thể hiện sự xuất sắc toàn diện trên mọi phương diện.",
  },
  en: {
    sectionCaption: "Sun* annual awards 2025",
    sectionTitle: "SAA 2025 Awards System",
    prizeCountLabel: "Number of awards:",
    prizeValueLabel: "Award value:",
    prizeDetailLink: "Award details",
    awardTopTalentFullDesc:
      "The Top Talent Award honors the most outstanding individuals in all aspects. These are people who have demonstrated exceptional capabilities, contributed positively to the organization's development, and inspired their colleagues.",
    awardTopProjectFullDesc:
      "The Top Project Award celebrates the most outstanding projects that delivered exceptional value to clients and the organization. Projects are evaluated based on product quality, operational efficiency, and client satisfaction.",
    awardTopProjectLeaderFullDesc:
      "The Top Project Leader Award honors the most outstanding project leaders who guided their teams to exceed expectations, demonstrating effective leadership and project management skills.",
    awardBestManagerFullDesc:
      "The Best Manager Award celebrates the most outstanding manager who built and developed teams, created a positive work environment, and contributed to the organization's growth strategy.",
    awardSignatureCreatorFullDesc:
      "The Signature 2025 - Creator Award honors individuals or teams with breakthrough initiatives that created new and distinctive value for Sun* in 2025.",
    awardMvpFullDesc:
      "The MVP (Most Valuable Person) Award honors the individual with the most valuable contribution to the organization, demonstrating excellence in all aspects.",
  },
};
