/**
 * Schools page, "Built for student safety, not fleet management" image.
 * One black (#101218) frame of two rounded squares joined diagonally, with the
 * girl with beaded braids top-left and the boy in the green sweater bottom-right,
 * matching Figma (desktop group 311:16843, 512x512; mobile group 311:16878, 358x358).
 * The photos are the site's existing portraits, which are the same images as in Figma.
 */
const DESKTOP_SHAPE =
  "M236 0C251.464 0 264 12.536 264 28V220C264 235.464 276.536 248 292 248H484C499.464 248 512 260.536 512 276V484C512 499.464 499.464 512 484 512H276C260.536 512 248 499.464 248 484V292C248 276.536 235.464 264 220 264H28C12.536 264 0 251.464 0 236V28C0 12.536 12.536 0 28 0H236Z";
const MOBILE_SHAPE =
  "M156.594 0C172.058 0 184.594 12.536 184.594 28V145.406C184.594 160.87 197.13 173.406 212.594 173.406H330C345.464 173.406 358 185.942 358 201.406V338.422C358 349.235 349.235 358 338.422 358H201.406C185.942 358 173.406 345.464 173.406 330V212.594C173.406 197.13 160.87 184.594 145.406 184.594H28C12.536 184.594 0 172.058 0 156.594V19.5781C0 8.76543 8.76543 0 19.5781 0H156.594Z";

function Frame({
  size,
  shape,
  girl,
  boy,
  photo,
  girlSrc,
  boySrc,
  className,
}: {
  size: number;
  shape: string;
  girl: [number, number, number];
  boy: [number, number, number];
  photo: number;
  girlSrc: string;
  boySrc: string;
  className: string;
}) {
  const id = "ss-" + size;
  return (
    <svg
      viewBox={"0 0 " + size + " " + size}
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="A smiling student with beaded braids and a smiling student in a green sweater"
      className={className}
    >
      <defs>
        <clipPath id={id + "-girl"}>
          <rect x={girl[0]} y={girl[1]} width={photo} height={photo} rx={girl[2]} />
        </clipPath>
        <clipPath id={id + "-boy"}>
          <rect x={boy[0]} y={boy[1]} width={photo} height={photo} rx={boy[2]} />
        </clipPath>
      </defs>
      <path d={shape} fill="#101218" />
      <image
        href={girlSrc}
        x={girl[0]}
        y={girl[1]}
        width={photo}
        height={photo}
        preserveAspectRatio="xMidYMid slice"
        clipPath={"url(#" + id + "-girl)"}
      />
      <image
        href={boySrc}
        x={boy[0]}
        y={boy[1]}
        width={photo}
        height={photo}
        preserveAspectRatio="xMidYMid slice"
        clipPath={"url(#" + id + "-boy)"}
      />
    </svg>
  );
}

export function SafetyPortraits({ girlSrc, boySrc }: { girlSrc: string; boySrc: string }) {
  return (
    <>
      <Frame
        size={512}
        shape={DESKTOP_SHAPE}
        girl={[25, 26, 20]}
        boy={[274, 274, 20]}
        photo={212}
        girlSrc={girlSrc}
        boySrc={boySrc}
        className="ml-auto hidden h-auto w-full max-w-[512px] lg:block"
      />
      <Frame
        size={358}
        shape={MOBILE_SHAPE}
        girl={[17.4805, 18.1797, 20]}
        boy={[191.586, 211.586, 20]}
        photo={148.2345}
        girlSrc={girlSrc}
        boySrc={boySrc}
        className="mx-auto block h-auto w-full max-w-[358px] lg:hidden"
      />
    </>
  );
}
