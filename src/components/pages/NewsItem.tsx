function NewsItem({ title, author, description, url, urlToImage }) {

    return (
        <li>
            <h2>{title}</h2>
            <h3>{author}</h3>
            <p>{description}</p>
            <a href={url}>{title}</a>
            <img src={urlToImage} alt={title} />
        </li>
    )
}

export default NewsItem
