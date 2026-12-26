import { ChristmasIntro } from './components/ChristmasIntro';
import { MemoryGallery } from './components/MemoryGallery';
import { InspirationMoment } from './components/InspirationMoment';
import { GiftReveal } from './components/GiftReveal';
import { Footer } from './components/Footer';
import { MusicControl } from './components/MusicControl';

function App() {
  return (
    <div className="min-h-[100svh] w-full bg-warm-ivory text-soft-charcoal overflow-x-clip">
      <main>
        <ChristmasIntro />
        <MemoryGallery />
        <InspirationMoment />
        <GiftReveal />
      </main>
      <Footer />
      <MusicControl />
    </div>
  );
}

export default App;
