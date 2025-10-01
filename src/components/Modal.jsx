import ReactDom from 'react-dom'

export default function Modal({children,handleclosemodel}) {
  return ReactDom.createPortal(
    <div className='modal-container'>
      <button onClick={handleclosemodel} className='modal-underlay'></button>
      <div className='modal-content'>
        {children}
      </div>
    </div>,document.getElementById("portal")
  )
}
