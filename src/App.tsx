import { LensProvider } from './providers/LensProvider'
import { ProgressRail } from './components/shell/ProgressRail'
import { LensSwitcher } from './components/shell/LensSwitcher'
import { SectionNav } from './components/shell/SectionNav'
import { HeroSection } from './components/sections/HeroSection'
import { Section01World } from './components/sections/Section01World'
import { Section02Transformation } from './components/sections/Section02Transformation'
import { Section03SAS } from './components/sections/Section03SAS'
import { Section04Validation } from './components/sections/Section04Validation'
import { Section05Submission } from './components/sections/Section05Submission'
import { SiteFooter } from './components/sections/SiteFooter'
import { TransitionBridge } from './components/layout/TransitionBridge'
import { section01 } from './content/section01'
import { section02 } from './content/section02'
import { section03 } from './content/section03'
import { section04 } from './content/section04'

export default function App() {
  return (
    <LensProvider>
      <div className="min-h-screen bg-lab text-white">
        {/* Global shell */}
        <ProgressRail />
        <LensSwitcher />
        <SectionNav />

        {/* Hero */}
        <HeroSection />

        {/* Section 01 */}
        <Section01World />

        {/* Bridge 01 → 02 */}
        <TransitionBridge
          fromStage="capture"
          toStage="standardize"
          handoff={section01.handoff}
        />

        {/* Section 02 */}
        <Section02Transformation />

        {/* Bridge 02 → 03 */}
        <TransitionBridge
          fromStage="standardize"
          toStage="program"
          handoff={section02.handoff}
        />

        {/* Section 03 */}
        <Section03SAS />

        {/* Bridge 03 → 04 */}
        <TransitionBridge
          fromStage="program"
          toStage="validate"
          handoff={section03.handoff}
        />

        {/* Section 04 */}
        <Section04Validation />

        {/* Bridge 04 → 05 */}
        <TransitionBridge
          fromStage="validate"
          toStage="submit"
          handoff={section04.handoff}
        />

        {/* Section 05 */}
        <Section05Submission />

        {/* Footer */}
        <SiteFooter />
      </div>
    </LensProvider>
  )
}
