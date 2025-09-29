import React, { useEffect, useReducer } from 'react'
import axios from 'axios'

// 1. initial state
const initialState = {
    loading: false,
    data: null,
    error: null,
}

// 2. Reducer function
function fetchReducer(state, action) {
    switch (action.type) {
        case 'FETCH_STARTS':
            return { loading: true, data: null, error: null };
        case 'FETCH_SUCCESS':
            return { loading: false, data: action.payload, error: null };
        case 'FETCH_ERROR':
            return { loading: false, data: null, error: action.error };
        default:
            return state;
    }
}

// 3. component
function Data_fetcher() {

    const [state, dispatch] = useReducer(fetchReducer, initialState)
    useEffect(() => {
        const fetchData = async () => {
            dispatch({ type: 'FETCH_STARTS' })
            try {
                let response = await axios.get("https://jsonplaceholder.typicode.com/posts")
                dispatch({ type: 'FETCH_SUCCESS', payload: response.data })
            } catch (error) {
                dispatch({ type: 'FETCH_ERROR', error: error.message || 'something went wrong!' })
            }
        }
        fetchData()
    }, [])

    return (
        <div>
            <h2>Post DATA</h2>
            {state.loading && <p>Loading....</p>}
            {state.error && <p style={{ color: "red" }}>{state.error}</p>}
            {state.data && (
                <ul>
                    {state.data.map((u) => (
                        <li key={u.id}>{u.title}</li>))}
                </ul>)}
        </div>
    )
}

export default Data_fetcher
