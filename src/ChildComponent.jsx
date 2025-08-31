function ChildComponent(props) {
    props.c();
    return (
        <>
            <h2>子組件</h2>
            <h2>{props.a}</h2>
            <h2>{props.b}</h2>
        </>
    )
}
export default ChildComponent;