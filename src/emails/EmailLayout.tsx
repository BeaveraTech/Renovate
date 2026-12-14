import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { emailFooter, emailTagline, type EmailContent } from "@/content/emails";
import { getEmailSiteUrl, getEmailSocialLinks, getEmailTargetUrl } from "@/lib/email/links";
import { emailTheme } from "@/lib/email/theme";

export interface EmailLayoutProps {
  content: EmailContent;
  footerReason: string;
  firstName: string | null;
  companyName?: string;
}

const colors = emailTheme.colors;
const socialIconPaths = {
  facebook: "facebook.svg",
  twitter: "x-twitter.svg",
  linkedin: "linkedin.svg",
  instagram: "instagram.svg",
  tiktok: "tiktok.svg",
  whatsapp: "whatsapp.svg",
  youtube: "youtube.svg",
} as const;
const fontAwesomeBrandsUrl =
  "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.2.0/svgs/brands/";

export function EmailLayout({ content, footerReason, firstName, companyName }: EmailLayoutProps) {
  const greetingName = firstName || companyName?.trim() || null;
  const greeting = greetingName ? `${content.greeting} ${greetingName},` : `${content.greeting},`;
  const siteUrl = getEmailSiteUrl();
  const guideUrl = process.env.EMAIL_GUIDE_URL;
  const logoPath = join(process.cwd(), "public", "images", "email", "logo.png");
  const logoUrl = new URL("/images/email/logo.png", siteUrl).toString();
  const privacyUrl = new URL("/privacy", siteUrl).toString();
  const socialItems = getEmailSocialLinks();

  return (
    <Html lang="en">
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      <Preview>{content.preheader}</Preview>
      <Body
        style={{
          margin: "0",
          backgroundColor: colors.bg1,
          color: colors.textdark,
          fontFamily: emailTheme.fontFamily,
          fontSize: emailTheme.fontSize.body,
          lineHeight: emailTheme.lineHeight.body,
          padding: emailTheme.spacing.page,
        }}
      >
        <Container
          style={{
            width: "100%",
            maxWidth: emailTheme.containerMaxWidth,
            margin: "0 auto",
          }}
        >
          <table
            role="presentation"
            width="100%"
            cellPadding="0"
            cellSpacing="0"
            style={{ borderCollapse: "collapse", backgroundColor: colors.bgwhite }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    padding: emailTheme.spacing.card,
                    borderRadius: `${emailTheme.cardRadius} ${emailTheme.cardRadius} 0 0`,
                  }}
                >
                  {existsSync(logoPath) ? (
                    <Img
                      src={logoUrl}
                      alt="Renovate."
                      width="144"
                      style={{
                        display: "block",
                        height: "auto",
                        marginBottom: emailTheme.spacing.stack,
                      }}
                    />
                  ) : (
                    <Text
                      style={{
                        margin: `0 0 ${emailTheme.spacing.stack}`,
                        color: colors.color2,
                        fontSize: emailTheme.fontSize.heading,
                        fontWeight: emailTheme.fontWeight.semibold,
                      }}
                    >
                      Renovate<span style={{ color: colors.color1 }}>.</span>
                    </Text>
                  )}
                  <Heading
                    as="h1"
                    style={{
                      margin: `0 0 ${emailTheme.spacing.stack}`,
                      color: colors.color2,
                      fontFamily: emailTheme.fontFamily,
                      fontSize: emailTheme.fontSize.heading,
                      fontWeight: emailTheme.fontWeight.semibold,
                      lineHeight: emailTheme.lineHeight.heading,
                    }}
                  >
                    {content.subject}
                  </Heading>
                  <Text style={{ ...bodyText, marginBottom: emailTheme.spacing.stack }}>
                    {greeting}
                  </Text>

                  {content.intro.map((paragraph) => (
                    <Text key={paragraph} style={bodyText}>
                      {paragraph}
                    </Text>
                  ))}

                  {content.sections.map((section, index) => (
                    <Section key={`${section.heading ?? "section"}-${index}`} style={sectionStyle}>
                      {section.heading ? (
                        <Heading as="h2" style={sectionHeadingStyle}>
                          {section.heading}
                        </Heading>
                      ) : null}
                      {section.paragraphs?.map((paragraph) => (
                        <Text key={paragraph} style={bodyText}>
                          {paragraph}
                        </Text>
                      ))}
                      {section.bullets?.length ? (
                        <ul
                          style={{
                            margin: `0 0 ${emailTheme.spacing.stack}`,
                            paddingLeft: emailTheme.spacing.stack,
                            color: colors.textdark,
                            fontFamily: emailTheme.fontFamily,
                            fontSize: emailTheme.fontSize.body,
                            lineHeight: emailTheme.lineHeight.body,
                          }}
                        >
                          {section.bullets.map((bullet) => (
                            <li key={bullet} style={{ paddingBottom: emailTheme.spacing.small }}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {section.button ? (
                        <EmailButton
                          label={section.button.label}
                          href={getEmailTargetUrl(section.button.target, siteUrl, guideUrl)}
                        />
                      ) : null}
                    </Section>
                  ))}

                  {content.buttons.map((button) => (
                    <EmailButton
                      key={`${button.label}-${button.target}`}
                      label={button.label}
                      href={getEmailTargetUrl(button.target, siteUrl, guideUrl)}
                    />
                  ))}

                  {content.closing.map((paragraph) => (
                    <Text key={paragraph} style={bodyText}>
                      {paragraph}
                    </Text>
                  ))}
                  {content.signOff.map((line, index) => (
                    <Text
                      key={`${line}-${index}`}
                      style={{
                        ...bodyText,
                        marginBottom: index === content.signOff.length - 1 ? "0" : "4px",
                      }}
                    >
                      {line}
                    </Text>
                  ))}

                  <Hr
                    style={{
                      margin: `${emailTheme.spacing.stack} 0`,
                      borderColor: colors.textlight,
                    }}
                  />
                  <Text style={{ ...bodyText, fontWeight: emailTheme.fontWeight.semibold }}>
                    {content.socialLabel}
                  </Text>
                  <table role="presentation" cellPadding="0" cellSpacing="0">
                    <tbody>
                      <tr>
                        {socialItems.map((social) => (
                          <td
                            key={social.platform}
                            style={{ paddingRight: emailTheme.spacing.stack, paddingBottom: "4px" }}
                          >
                            <Link
                              href={social.href}
                              aria-label={social.label}
                              style={{ display: "inline-block", textDecoration: "none" }}
                            >
                              <Img
                                src={`${fontAwesomeBrandsUrl}${socialIconPaths[social.platform]}`}
                                alt={social.label}
                                width="24"
                                height="24"
                                style={{ display: "block" }}
                              />
                            </Link>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: `${emailTheme.spacing.stack} ${emailTheme.spacing.card}`,
                    backgroundColor: colors.bg1,
                    borderRadius: `0 0 ${emailTheme.cardRadius} ${emailTheme.cardRadius}`,
                  }}
                >
                  <Text style={footerText}>{footerReason}</Text>
                  <Text style={footerText}>{emailFooter.optOut}</Text>
                  <Text style={footerText}>{emailFooter.company}</Text>
                  <Text style={footerText}>
                    <Link href={privacyUrl} style={{ color: colors.color2 }}>
                      Privacy Policy
                    </Link>
                  </Text>
                  <Text
                    style={{
                      margin: `${emailTheme.spacing.stack} 0 0`,
                      color: colors.color2,
                      fontFamily: emailTheme.fontFamily,
                      fontSize: emailTheme.fontSize.small,
                      fontWeight: emailTheme.fontWeight.semibold,
                      textAlign: "center",
                    }}
                  >
                    {emailTagline}
                  </Text>
                </td>
              </tr>
            </tbody>
          </table>
        </Container>
      </Body>
    </Html>
  );
}

interface EmailButtonProps {
  label: string;
  href?: string;
}

function EmailButton({ label, href }: EmailButtonProps) {
  if (!href) return null;

  return (
    <Section style={{ margin: `${emailTheme.spacing.stack} 0` }}>
      <Button
        href={href}
        style={{
          display: "inline-block",
          minHeight: emailTheme.buttonMinHeight,
          padding: `0 ${emailTheme.spacing.buttonHorizontal}`,
          borderRadius: emailTheme.buttonRadius,
          backgroundColor: emailTheme.colors.color2,
          color: emailTheme.colors.bgwhite,
          fontFamily: emailTheme.fontFamily,
          fontSize: emailTheme.fontSize.body,
          fontWeight: emailTheme.fontWeight.semibold,
          lineHeight: emailTheme.buttonMinHeight,
          textDecoration: "none",
        }}
      >
        {label}
      </Button>
    </Section>
  );
}

const bodyText = {
  margin: `0 0 ${emailTheme.spacing.stack}`,
  color: colors.textdark,
  fontFamily: emailTheme.fontFamily,
  fontSize: emailTheme.fontSize.body,
  lineHeight: emailTheme.lineHeight.body,
} as const;

const sectionStyle = {
  marginTop: emailTheme.spacing.stack,
};

const sectionHeadingStyle = {
  margin: `0 0 ${emailTheme.spacing.small}`,
  color: colors.color2,
  fontFamily: emailTheme.fontFamily,
  fontSize: emailTheme.fontSize.body,
  fontWeight: emailTheme.fontWeight.semibold,
  lineHeight: emailTheme.lineHeight.heading,
} as const;

const footerText = {
  margin: `0 0 ${emailTheme.spacing.small}`,
  color: colors.textdark,
  fontFamily: emailTheme.fontFamily,
  fontSize: emailTheme.fontSize.small,
  lineHeight: emailTheme.lineHeight.body,
} as const;
