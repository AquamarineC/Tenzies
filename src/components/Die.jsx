
export default function Die(props){

    const styles = {
        backgroundColor: props.isHeld ? '#59e391' : "white",
    }


    return(
        <button onClick={() => props.hold(props.id)} 
                style={styles} 
                aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`}
                aria-pressed = {props.isHeld}
                
                >
            {props.value}   
        </button>
    )
}
