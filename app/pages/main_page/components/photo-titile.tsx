import Image from "next/image";

export interface PhotoTitleProps {
  text: string,
  img_url: string
}

export interface GroupPhotoProps {
  items: Array<PhotoTitleProps>
}

export const GroupPhoto = ({ items }: GroupPhotoProps) => {

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 12, width: '100%', boxSizing: 'border-box' }}>
      {items.map((item, index) => (
        <div key={index} style={{ flex: 1 }}>
          <PhotoWithText text={item.text} img_url={item.img_url} />
        </div>
      ))}
    </div>
  )

}

export const PhotoWithText = ({ text, img_url }: PhotoTitleProps) => {

  const imageSrc = img_url.startsWith('/') ? img_url : `/${img_url}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', position: 'relative' }}>
      <div >
        <p style={{
          fontSize: '25px',
          letterSpacing: '5%',
          marginBottom: '142px', marginTop: '73px', fontFamily: 'Arial, sans-serif',
          textTransform: 'uppercase',
        }}>{text}</p>
      </div>

      <div style={{
        width: '100%',
        height: '600px',
      }}>

        <Image
          src={imageSrc}
          fill
          alt={text || "Image"}
          style={{
            objectFit: 'contain',
            objectPosition: 'center',
          }}
        />
      </div>

    </div>
  )
}
