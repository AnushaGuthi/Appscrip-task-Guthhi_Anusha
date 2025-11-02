import './index.css'

const AppItem = props => {
  const {appDetails} = props
  const {productName, imageUrl,productDiscription} = appDetails

  return (
    <li className="app-item">
      <img className="app-image" src={imageUrl} alt={productName} />
      <div>
          <p className="app-name">{productName}</p>
          <p className="app-discription">{productDiscription}</p>
      </div>
    
    </li>
  )
}

export default AppItem