import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          borderRadius: "36px",
          border: "3px solid rgba(255, 255, 255, 0.2)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "126px",
            height: "52px",
            borderRadius: "9999px",
            border: "5px solid #a3a3a3",
            transform: "rotate(-24deg)",
            display: "flex",
          }}
        />
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "9999px",
            backgroundColor: "#ffffff",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "30px",
            top: "60px",
            width: "18px",
            height: "18px",
            borderRadius: "9999px",
            backgroundColor: "#000000",
            border: "4px solid #ffffff",
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
