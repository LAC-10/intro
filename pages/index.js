import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>I'm Ljay. Honestly, websites fascinate me in their entirety—the visual craftsmanship and the structural engineering. I'm captivated by thoughtful UI that engages users immediately, but equally drawn to the backend architecture that enables those experiences. Currently immersed in React and Next.js. The technical implementation behind real-time collaborative features, like those in modern productivity tools, is something I've been wanting to deconstruct and rebuild myself.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}