import { SectionBlock } from "@/components/blocks/section.block";
import { HeadingBlock } from "@/components/blocks/heading.block";
import { HeaderSectionABlock } from "@/components/blocks/header-section-a.block";
import React from "react";
import { SectionMiddleTextBlock } from "@/components/blocks/section-middle-text.block";
import { SectionOfferBlockV1 } from "@/components/blocks/section-offer.block";
import { ChildBlockOfferV1 } from "@/components/blocks/offer-block.child-block";
import { ImageBlock } from "@/components/blocks/image.block";
import { SectionFullMiddle } from "@/components/blocks/section-full-middle";
import { SectionMultiColumnsBlock } from "@/components/blocks/section-multi-columns.block";
import { CardBlock } from "@/components/blocks/card.block";
import { Navbar } from "@/components/blocks/navbar";
import { RichTextEditorBlock } from "@/components/blocks/rich-text-editor";
import { ChildBlockSubHeading } from "@/components/blocks/offer-block-subheading.child-block";
import { SectionOfferDetailsBlock } from "@/components/blocks/section-offer-details.block";
import { Footer } from "@/components/footer";
import { SectionReviewsBlock } from "@/components/blocks/section-reviews.block";
import { SpaceBlock } from "@/components/blocks/space.block";
import { SectionTwoColumnsBlock } from "@/components/blocks/section-two-columns.block";
import { ContactFormBlock } from "@/components/blocks/contact-form";
import { SectionMiddleImage } from "@/components/blocks/section-middle-image";
import { SectionBannerBlock } from "@/components/blocks/section-banner.block";
import { SectionMiddleTextImage } from "@/components/blocks/section-middle-text-image.block";
import { SectionFullStory } from "@/components/blocks/section-full-story.block";

export type getPuckConfigOptions = {
  showNavigation: boolean;
  stickyNavigation: boolean;
  showFooter: boolean;
};

export function getPuckConfig({
  showNavigation,
  showFooter,
}: getPuckConfigOptions) {
  return {
    components: {
      Section: SectionBlock,
      Heading: HeadingBlock,
      HeaderSectionA: HeaderSectionABlock,
      SectionMiddleTextBlock: SectionMiddleTextBlock,
      SectionFullMiddle: SectionFullMiddle,
      SectionOfferBlockV1: SectionOfferBlockV1,
      ChildBlockOfferV1: ChildBlockOfferV1,
      ChildBlockSubHeading: ChildBlockSubHeading,
      Image: ImageBlock,
      Card: CardBlock,
      RichTextEditorBlock: RichTextEditorBlock,
      SectionMiddleImage: SectionMiddleImage,
      SectionOfferDetailsBlock: SectionOfferDetailsBlock,
      SectionReviewsBlock: SectionReviewsBlock,
      SpaceBlock: SpaceBlock,
      ContactFormBlock: ContactFormBlock,
      SectionMultiColumnsBlock: SectionMultiColumnsBlock,
      SectionTwoColumnsBlock: SectionTwoColumnsBlock,
      SectionBannerBlock: SectionBannerBlock,
      SectionMiddleTextImage: SectionMiddleTextImage,
      SectionFullStory: SectionFullStory,
    },
    categories: {
      sections: {
        components: [
          "Section",
          "HeaderSectionA",
          "SectionMiddleTextBlock",
          "SectionOfferBlockV1",
          "SectionFullMiddle",
          "CardBlock",
          "SectionOfferDetailsBlock",
          "SectionReviewsBlock",
          "SpaceBlock",
          "SectionMultiColumnsBlock",
          "SectionTwoColumnsBlock",
          "SectionMiddleImage",
          "SectionBannerBlock",
          "SectionMiddleTextImage",
          "SectionFullStory",
        ],
      },
      text: {
        components: ["Heading", "RichTextEditorBlock"],
      },
      content: {
        components: ["PuckRichText"],
      },
      offers: {
        components: ["ChildBlockOfferV1", "ChildBlockSubHeading"],
      },
    },
    root: {
      render: ({ children }: { children: React.ReactNode }) => {
        return (
          <main className="web w-full overflow-x-hidden">
            {showNavigation && <Navbar />}
            {children}
            {showFooter && <Footer />}
          </main>
        );
      },
    },
  };
}
