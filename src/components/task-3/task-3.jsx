

function Picture({ imgInfo: { url, alt } }) {
  return <img src={url} alt={alt} width="200px" height="200px"></img>;
}

export default Picture