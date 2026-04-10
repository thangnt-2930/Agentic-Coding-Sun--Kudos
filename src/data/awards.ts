export type AwardCategory = {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  thumbnail: string;
};

export const awardCategories: AwardCategory[] = [
  {
    id: "top-talent",
    slug: "top-talent",
    titleKey: "awardTopTalentTitle",
    descriptionKey: "awardTopTalentDesc",
    thumbnail: "/assets/award-top-talent.png",
  },
  {
    id: "top-project",
    slug: "top-project",
    titleKey: "awardTopProjectTitle",
    descriptionKey: "awardTopProjectDesc",
    thumbnail: "/assets/award-top-project.png",
  },
  {
    id: "top-project-leader",
    slug: "top-project-leader",
    titleKey: "awardTopProjectLeaderTitle",
    descriptionKey: "awardTopProjectLeaderDesc",
    thumbnail: "/assets/award-top-project-leader.png",
  },
  {
    id: "best-manager",
    slug: "best-manager",
    titleKey: "awardBestManagerTitle",
    descriptionKey: "awardBestManagerDesc",
    thumbnail: "/assets/award-best-manager.png",
  },
  {
    id: "signature-2025-creator",
    slug: "signature-2025-creator",
    titleKey: "awardSignatureCreatorTitle",
    descriptionKey: "awardSignatureCreatorDesc",
    thumbnail: "/assets/award-signature-creator.png",
  },
  {
    id: "mvp",
    slug: "mvp",
    titleKey: "awardMvpTitle",
    descriptionKey: "awardMvpDesc",
    thumbnail: "/assets/award-mvp.png",
  },
];
