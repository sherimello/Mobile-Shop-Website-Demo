import { CustomCursor } from './components/Cursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ProductGrid } from './components/ProductGrid';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen text-black w-full overflow-x-hidden selection:bg-black selection:text-white">
      <CustomCursor />
      <Header />
      
      <main>
        <Hero />
        
        {/* Intro Statement between Marquee and Grid as per instructions: "a continuous motion marquee, a centered introductory statement, and a balanced two-column project grid" */}
        <Marquee />
        
        <section className="py-32 md:py-48 px-6 flex justify-center items-center min-h-[50vh]">
          <p className="max-w-5xl text-center text-4xl md:text-6xl font-bold tracking-tighter-custom leading-[1.1]">
            WE EXIST AT THE INTERSECTION OF TECHNOLOGICAL ADVANCEMENT AND STRICT VISUAL DISCIPLINE. 
            <br/><br/>
            REJECTING THE SUPERFLUOUS, WE PRESENT ONLY THE ESSENTIAL.
          </p>
        </section>

        <ProductGrid />
      </main>

      <Footer />
    </div>
  );
}

export default App;
