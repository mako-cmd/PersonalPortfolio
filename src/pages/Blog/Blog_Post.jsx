import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Blog_Post.css'

//The shell every post sits in: title, date, picture and the way back
const Blog_Post = ({ title, intro, date, image, imageAlt, children }) => {
  useEffect(() => {
    const siteTitle = document.title
    document.title = title + ' | Mako.Dev'
    window.scrollTo({ top: 0, behavior: 'instant' })

    return () => {
      document.title = siteTitle
    }
  }, [title])

  return (
    <main className='blog-page'>
      <article className='blog-post'>
        <header>
          <h1>{title}</h1>
          <p className='blog-intro'>{intro}</p>
          <p className='blog-date'>{date}</p>
        </header>
        {image && <img src={image} alt={imageAlt ?? ''} />}
        {children}
        <footer>
          <Link to='/#Projects'>Back to projects</Link>
        </footer>
      </article>
    </main>
  )
}

export default Blog_Post
