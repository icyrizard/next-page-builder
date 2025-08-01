"use client";

import React, { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import classNames from "classnames";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import {
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { typographyFields } from "@/app/(admin)/editor/fields/typography.fields";
import { AlertCircleIcon, SendIcon } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";

export const ContactFormBlock = {
  fields: {
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
      label: "Heading Color",
    },
    headingFont: {
      label: "Heading Font",
      ...typographyFields.font,
    },
    headingFontSize: {
      label: "Heading Font Size",
      ...typographyFields.fontSize,
    },
    ...sectionColorFields,
    ...layoutFields,
  },
  defaultProps: {
    headingFontSize: {
      default: "text-3xl",
      sm: "text-3xl",
      md: "text-3xl",
      lg: "text-6xl",
      xl: "text-6xl",
    },
    splitAmounts: {
      default: "1",
      sm: "1",
      md: "2",
      lg: "2",
      xl: "2",
    },
    orientation: {
      default: "flex-col",
      sm: "flex-col",
      md: "flex-row",
      lg: "flex-row",
      xl: "flex-row",
    },
  },
  render: (props: any) => {
    const defaultStyles = "contact-form-block relative overflow-hidden";

    const containerClasses = twMerge(
      defaultStyles,
      parseResponsiveTailwindValue(props.marginY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
      parseResponsiveTailwindValue(props.orientation),
      parseResponsiveTailwindValue(props.flexDirection),
      props.backgroundColor,
    );

    const headingClasses = twMerge(
      "whitespace-pre",
      props.headingColor,
      props.headingFont,
      parseResponsiveTailwindValue(props.headingFontSize),
    );

    const contentClasses = twMerge(
      "w-full h-full overflow-hidden relative max-w-md py-4",
      props.contentBackgroundColor,
    );

    const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
    });

    const [errors, setErrors] = useState({
      name: "",
      email: "",
      message: "",
      send: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const recaptchaRef = useRef(null);

    const validate = () => {
      let valid = true;
      let newErrors = { name: "", email: "", message: "" };

      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
        valid = false;
      }
      if (
        !formData.email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = "Valid email is required";
        valid = false;
      }
      if (!formData.message.trim()) {
        newErrors.message = "Message cannot be empty";
        valid = false;
      }
      //@ts-ignore
      setErrors(newErrors);
      return valid;
    };

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    //@ts-ignore
    const handleSubmit = async (e) => {
      e.preventDefault();

      //@ts-ignore
      const captchaToken = await recaptchaRef!.current!.executeAsync();

      if (!captchaToken) {
        alert("Please verify that you are human.");
        return;
      }

      if (validate()) {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, captcha: captchaToken }),
        });

        if (response.ok) {
          setSubmitted(true);
          setFormData({ name: "", email: "", message: "" });
          //@ts-ignore
          recaptchaRef.current?.reset();
          setTimeout(() => setSubmitted(false), 3000);
        } else {
          alert("Failed to send message");
          setErrors({
            ...errors,
            send: "Failed to send message - please try again later, apologies for the inconvenience.",
          });
        }
      }
    };

    return (
      <div className={containerClasses}>
        {props.headingText && (
          <div className="w-full">
            <div className="flex">
              <h2 className={classNames("leading-0", headingClasses)}>
                {props.headingText}
              </h2>
            </div>
            <div className="max-w-md">
              {props.puck.renderDropZone({
                zone: "text",
                style: {
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                },
              })}
            </div>
          </div>
        )}
        <div className={contentClasses}>
          <div
            className={classNames(
              submitted && "opacity-100",
              "opacity-0 text-center text-2xl font-body text-green-600 transition-opacity duration-300",
            )}
          >
            Message sent successfully!
          </div>

          <form
            onSubmit={handleSubmit}
            className={classNames(
              !submitted && "opacity-100",
              "transition-opacity opacity-0 duration-300 space-y-4",
            )}
          >
            <div>
              <label className="block font-raleway font-medium mb-1">
                Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="px-2 py-3 border border-neutral-300 rounded-md w-full font-body outline-none"
                />
              </div>
              {errors.name && (
                <p className="text-secondary text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="block font-raleway font-medium mb-1">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="px-2 py-3 border border-neutral-300 rounded-md w-full font-body outline-none"
                />
              </div>
              {errors.email && (
                <p className="text-secondary text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="block font-raleway font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Your Question"
                value={formData.message}
                onChange={handleChange}
                className="px-2 py-3 border border-neutral-300 rounded-md w-full font-body outline-none"
              />
              {errors.message && (
                <p className="text-secondary text-sm mt-1">{errors.message}</p>
              )}
            </div>
            {process.env.NEXT_PUBLIC_RECAPTCHA_KEY && (
              <div>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_KEY!}
                  size="invisible"
                />
              </div>
            )}

            {errors.send && (
              <div className={"text-center text-2xl font-body text-secondary"}>
                <div className={"flex gap-2"}>
                  <AlertCircleIcon size={32} /> {errors.send}
                </div>
              </div>
            )}
            <button
              type="submit"
              className="flex items-center justify-end gap-2 bg-secondary text-white px-4 py-2 rounded-md cursor-pointer hover:bg-secondary-hover-dark"
            >
              <SendIcon size={16} /> Send
            </button>
          </form>
        </div>
      </div>
    );
  },
};
