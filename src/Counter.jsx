import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './counterAction';

export default function Counter() {
    const count = useSelector((state) => {return state.counter.count});
    const dispatch = useDispatch();
    return (
        <>
            <h2>{count}</h2>
            <button onClick={() => {dispatch(increment())}}>Increment</button>
            <button onClick={() => {dispatch(decrement())}}>Decrement</button>
            <button onClick={() => {dispatch(reset())}}>Reset</button>
        </>
    )
}
