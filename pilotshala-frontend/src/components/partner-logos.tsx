import Image from "next/image"

export function PartnerLogos() {
  const logos = [
    { name: "Delta Airlines", width: 120, height: 40 },
    { name: "United Airlines", width: 120, height: 40 },
    { name: "American Airlines", width: 120, height: 40 },
    { name: "Emirates", width: 120, height: 40 },
    { name: "Lufthansa", width: 120, height: 40 },
    { name: "British Airways", width: 120, height: 40 },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
      {logos.map((logo) => (
        <div key={logo.name} className="flex items-center justify-center">
          <Image
            src={`/placeholder.svg?height=${logo.height}&width=${logo.width}`}
            alt={`${logo.name} logo`}
            width={logo.width}
            height={logo.height}
            className="opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
          />
        </div>
      ))}
    </div>
  )
}
