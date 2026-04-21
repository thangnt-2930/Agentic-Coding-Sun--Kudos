import type { Locale } from "@/libs/i18n/login-translations";

export type LiveBoardTranslations = {
  heroTitle: string;
  inputPlaceholder: string;
  sectionSubtitle: string;
  highlightTitle: string;
  spotlightTitle: string;
  allKudosTitle: string;
  filterHashtag: string;
  filterDepartment: string;
  searchPlaceholder: string;
  openGiftButton: string;
  copyLinkLabel: string;
  copyLinkToast: string;
  viewDetailsLabel: string;
  statKudosReceived: string;
  statKudosSent: string;
  statHeartsReceived: string;
  statSecretBoxOpened: string;
  statSecretBoxUnopened: string;
  sidebarGiftRecipientsTitle: string;
  sidebarRankUpgradesTitle: string;
  emptyFeedTitle: string;
  emptyFeedDescription: string;
  errorRetry: string;
  kudosCounter: string;
  paginationOf: string;
};

export const liveBoardTranslations: Record<Locale, LiveBoardTranslations> = {
  vi: {
    heroTitle: "Hệ thống ghi nhận và cảm ơn",
    inputPlaceholder: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?",
    sectionSubtitle: "Sun* Annual Awards 2025",
    highlightTitle: "HIGHLIGHT KUDOS",
    spotlightTitle: "SPOTLIGHT BOARD",
    allKudosTitle: "ALL KUDOS",
    filterHashtag: "Hashtag",
    filterDepartment: "Phòng ban",
    searchPlaceholder: "Tìm kiếm",
    openGiftButton: "Mở quà",
    copyLinkLabel: "Copy Link",
    copyLinkToast: "Link copied — ready to share!",
    viewDetailsLabel: "Xem chi tiết",
    statKudosReceived: "Số Kudos bạn nhận được:",
    statKudosSent: "Số Kudos bạn đã gửi:",
    statHeartsReceived: "Số tim bạn nhận được:",
    statSecretBoxOpened: "Số Secret Box bạn đã mở:",
    statSecretBoxUnopened: "Số Secret Box chưa mở:",
    sidebarGiftRecipientsTitle: "10 SUNNER NHẬN QUÀ\nMỚI NHẤT",
    sidebarRankUpgradesTitle: "10 SUNNER CÓ SỰ THĂNG HẠNG\nMỚI NHẤT",
    emptyFeedTitle: "Chưa có Kudos nào",
    emptyFeedDescription: "Hãy là người đầu tiên gửi lời cảm ơn!",
    errorRetry: "Thử lại",
    kudosCounter: "KUDOS",
    paginationOf: "/",
  },
  en: {
    heroTitle: "Recognition & Appreciation System",
    inputPlaceholder: "Who would you like to send a thank-you and recognition to today?",
    sectionSubtitle: "Sun* Annual Awards 2025",
    highlightTitle: "HIGHLIGHT KUDOS",
    spotlightTitle: "SPOTLIGHT BOARD",
    allKudosTitle: "ALL KUDOS",
    filterHashtag: "Hashtag",
    filterDepartment: "Department",
    searchPlaceholder: "Search",
    openGiftButton: "Open Gift",
    copyLinkLabel: "Copy Link",
    copyLinkToast: "Link copied — ready to share!",
    viewDetailsLabel: "View Details",
    statKudosReceived: "Kudos received:",
    statKudosSent: "Kudos sent:",
    statHeartsReceived: "Hearts received:",
    statSecretBoxOpened: "Secret Boxes opened:",
    statSecretBoxUnopened: "Secret Boxes unopened:",
    sidebarGiftRecipientsTitle: "10 LATEST GIFT\nRECIPIENTS",
    sidebarRankUpgradesTitle: "10 LATEST RANK\nUPGRADES",
    emptyFeedTitle: "No Kudos yet",
    emptyFeedDescription: "Be the first to send appreciation!",
    errorRetry: "Retry",
    kudosCounter: "KUDOS",
    paginationOf: "/",
  },
};
