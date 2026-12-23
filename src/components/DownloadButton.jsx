export default function DownloadButton({ photo }) {
  return <a className="download" href={photo.src} download={photo.name}>Descargar HD</a>
}
