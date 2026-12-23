import "./Portrait.css";

export default function Portrait() {
  return (
    <div className="portrait">
      <img
        src="/images/sachin-640.webp"
        srcSet="/images/sachin-360.webp 360w, /images/sachin-640.webp 640w, /images/sachin-960.webp 960w"
        sizes="(min-width: 1024px) min(30vw, 380px), min(56vw, 320px)"
        width={640}
        height={640}
        alt="Illustration of Sachin Pullakat Santosh in black glasses and a blazer"
      />
    </div>
  );
}
