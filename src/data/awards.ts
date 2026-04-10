export type AwardCategory = {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  thumbnail: string;
  prizeCount?: string;
  prizeUnit?: string;
  prizeValue?: string;
  fullDescriptionKey?: string;
};

export const awardCategories: AwardCategory[] = [
  {
    id: "top-talent",
    slug: "top-talent",
    titleKey: "awardTopTalentTitle",
    descriptionKey: "awardTopTalentDesc",
    thumbnail: "/assets/award-top-talent.png",
    prizeCount: "10",
    prizeUnit: "Đơn vị",
    prizeValue: "7.000.000 VNĐ cho mỗi giải thưởng",
    fullDescriptionKey: "awardTopTalentFullDesc",
  },
  {
    id: "top-project",
    slug: "top-project",
    titleKey: "awardTopProjectTitle",
    descriptionKey: "awardTopProjectDesc",
    thumbnail: "/assets/award-top-project.png",
    prizeCount: "02",
    prizeUnit: "Tập thể",
    prizeValue: "15.000.000 VNĐ",
    fullDescriptionKey: "awardTopProjectFullDesc",
  },
  {
    id: "top-project-leader",
    slug: "top-project-leader",
    titleKey: "awardTopProjectLeaderTitle",
    descriptionKey: "awardTopProjectLeaderDesc",
    thumbnail: "/assets/award-top-project-leader.png",
    prizeCount: "03",
    prizeUnit: "Cá nhân",
    prizeValue: "7.000.000 VNĐ",
    fullDescriptionKey: "awardTopProjectLeaderFullDesc",
  },
  {
    id: "best-manager",
    slug: "best-manager",
    titleKey: "awardBestManagerTitle",
    descriptionKey: "awardBestManagerDesc",
    thumbnail: "/assets/award-best-manager.png",
    prizeCount: "01",
    prizeUnit: "Cá nhân",
    prizeValue: "10.000.000 VNĐ",
    fullDescriptionKey: "awardBestManagerFullDesc",
  },
  {
    id: "signature-2025-creator",
    slug: "signature-2025-creator",
    titleKey: "awardSignatureCreatorTitle",
    descriptionKey: "awardSignatureCreatorDesc",
    thumbnail: "/assets/award-signature-creator.png",
    prizeCount: "01",
    prizeUnit: "",
    prizeValue: "5.000.000 VNĐ (cá nhân), 8.000.000 VNĐ (tập thể)",
    fullDescriptionKey: "awardSignatureCreatorFullDesc",
  },
  {
    id: "mvp",
    slug: "mvp",
    titleKey: "awardMvpTitle",
    descriptionKey: "awardMvpDesc",
    thumbnail: "/assets/award-mvp.png",
    prizeCount: "01",
    prizeUnit: "",
    prizeValue: "15.000.000 VNĐ",
    fullDescriptionKey: "awardMvpFullDesc",
  },
];
