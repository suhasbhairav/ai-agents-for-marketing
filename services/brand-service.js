import { brandProfile } from "@/lib/demo-data";

export async function getBrandProfile() {
  return brandProfile;
}

export async function testBrandVoice(text) {
  const prohibited = brandProfile.wordsToAvoid.filter((word) => text.toLowerCase().includes(word));
  return {
    score: prohibited.length ? 68 : 92,
    findings: prohibited.length ? [`Avoid: ${prohibited.join(", ")}`] : ["Tone fits the saved brand profile."],
    revision: text.replace(/revolutionary|guaranteed|hack/gi, "practical"),
  };
}
