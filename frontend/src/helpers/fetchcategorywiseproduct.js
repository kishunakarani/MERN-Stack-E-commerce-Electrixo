import summaryAPI from '../common'

const fetchcategorywiseproduct = async(category) => {

    const response = await fetch(summaryAPI.categorywiseproduct.url,{
        method : summaryAPI.categorywiseproduct.method,
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify({
            category : category
        })
    })

    const dataresponse = await response.json()

    return dataresponse
}

export default fetchcategorywiseproduct