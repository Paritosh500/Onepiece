import React from 'react'

export default function Alert(props) {
  /*function capitalize(word)
  {
    const lower=word.toLowerCase()
    return lower.charAt(0).toUpperCase()+lower.slice(1)
  }*/
  return (
   <>
   {props.heading && <div className="alert alert-success alert-dismissible fade show" role="alert">
<strong>{props.heading.ty}</strong>:{props.heading.msg}
  
</div>}
    </>
  )
}


