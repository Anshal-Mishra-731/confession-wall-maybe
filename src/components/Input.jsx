//We need to use forwardref here, because we are creating this input comp here but we will use it at other places which complicates state management without forwardref
import React, { forwardRef, useId } from 'react';

function Input({
    label, 
    type = "text",
    className = '',
    ...props
}, ref) {
    const id = useId();
    return (
        <div className= 'w-full'>
            {label ? <label htmlFor={id} className='inline-block mb-1 pl-1'>{label}</label> : null}
            <input
                type = {type}
                className= {`${ className }`}
                ref={ref}
                id = {id}
                {...props}
            />
        </div>
    )
}

export default React.forwardRef(Input);
