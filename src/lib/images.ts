// Every photo on the site, in AVIF and WebP at several widths. Pointers live in src/assets/img.
// To add a photo: export it at 480, 960 and up to 1600px wide in both formats, upload each with
// lovable-assets into src/assets/img, then add an entry here.
import hero480Avif from "@/assets/img/hero-ethdenver-panel-480.avif.asset.json";
import hero960Avif from "@/assets/img/hero-ethdenver-panel-960.avif.asset.json";
import hero1440Avif from "@/assets/img/hero-ethdenver-panel-1440.avif.asset.json";
import hero480Webp from "@/assets/img/hero-ethdenver-panel-480.webp.asset.json";
import hero960Webp from "@/assets/img/hero-ethdenver-panel-960.webp.asset.json";
import hero1440Webp from "@/assets/img/hero-ethdenver-panel-1440.webp.asset.json";
import kolzTeam480Avif from "@/assets/img/kolz-team-480.avif.asset.json";
import kolzTeam960Avif from "@/assets/img/kolz-team-960.avif.asset.json";
import kolzTeam1600Avif from "@/assets/img/kolz-team-1600.avif.asset.json";
import kolzTeam480Webp from "@/assets/img/kolz-team-480.webp.asset.json";
import kolzTeam960Webp from "@/assets/img/kolz-team-960.webp.asset.json";
import kolzTeam1600Webp from "@/assets/img/kolz-team-1600.webp.asset.json";
import amuletTeam480Avif from "@/assets/img/amulet-team-singapore-480.avif.asset.json";
import amuletTeam960Avif from "@/assets/img/amulet-team-singapore-960.avif.asset.json";
import amuletTeam480Webp from "@/assets/img/amulet-team-singapore-480.webp.asset.json";
import amuletTeam960Webp from "@/assets/img/amulet-team-singapore-960.webp.asset.json";
import amuletPartner480Avif from "@/assets/img/amulet-partner-meeting-480.avif.asset.json";
import amuletPartner960Avif from "@/assets/img/amulet-partner-meeting-960.avif.asset.json";
import amuletPartner1600Avif from "@/assets/img/amulet-partner-meeting-1600.avif.asset.json";
import amuletPartner480Webp from "@/assets/img/amulet-partner-meeting-480.webp.asset.json";
import amuletPartner960Webp from "@/assets/img/amulet-partner-meeting-960.webp.asset.json";
import amuletPartner1600Webp from "@/assets/img/amulet-partner-meeting-1600.webp.asset.json";
import amuletEvent480Avif from "@/assets/img/amulet-event-singapore-480.avif.asset.json";
import amuletEvent960Avif from "@/assets/img/amulet-event-singapore-960.avif.asset.json";
import amuletEvent1600Avif from "@/assets/img/amulet-event-singapore-1600.avif.asset.json";
import amuletEvent480Webp from "@/assets/img/amulet-event-singapore-480.webp.asset.json";
import amuletEvent960Webp from "@/assets/img/amulet-event-singapore-960.webp.asset.json";
import amuletEvent1600Webp from "@/assets/img/amulet-event-singapore-1600.webp.asset.json";
import pondoPrize480Avif from "@/assets/img/pondo-prize-winner-480.avif.asset.json";
import pondoPrize960Avif from "@/assets/img/pondo-prize-winner-960.avif.asset.json";
import pondoPrize1600Avif from "@/assets/img/pondo-prize-winner-1600.avif.asset.json";
import pondoPrize480Webp from "@/assets/img/pondo-prize-winner-480.webp.asset.json";
import pondoPrize960Webp from "@/assets/img/pondo-prize-winner-960.webp.asset.json";
import pondoPrize1600Webp from "@/assets/img/pondo-prize-winner-1600.webp.asset.json";
import pondoBooth480Avif from "@/assets/img/pondo-booth-prize-480.avif.asset.json";
import pondoBooth960Avif from "@/assets/img/pondo-booth-prize-960.avif.asset.json";
import pondoBooth1600Avif from "@/assets/img/pondo-booth-prize-1600.avif.asset.json";
import pondoBooth480Webp from "@/assets/img/pondo-booth-prize-480.webp.asset.json";
import pondoBooth960Webp from "@/assets/img/pondo-booth-prize-960.webp.asset.json";
import pondoBooth1600Webp from "@/assets/img/pondo-booth-prize-1600.webp.asset.json";
import speakingPanel480Avif from "@/assets/img/ethdenver-defi-panel-480.avif.asset.json";
import speakingPanel960Avif from "@/assets/img/ethdenver-defi-panel-960.avif.asset.json";
import speakingPanel1600Avif from "@/assets/img/ethdenver-defi-panel-1600.avif.asset.json";
import speakingPanel480Webp from "@/assets/img/ethdenver-defi-panel-480.webp.asset.json";
import speakingPanel960Webp from "@/assets/img/ethdenver-defi-panel-960.webp.asset.json";
import speakingPanel1600Webp from "@/assets/img/ethdenver-defi-panel-1600.webp.asset.json";
import kolzBooth480Avif from "@/assets/img/kolz-booth-480.avif.asset.json";
import kolzBooth960Avif from "@/assets/img/kolz-booth-960.avif.asset.json";
import kolzBooth1600Avif from "@/assets/img/kolz-booth-1600.avif.asset.json";
import kolzBooth480Webp from "@/assets/img/kolz-booth-480.webp.asset.json";
import kolzBooth960Webp from "@/assets/img/kolz-booth-960.webp.asset.json";
import kolzBooth1600Webp from "@/assets/img/kolz-booth-1600.webp.asset.json";
import avatar480Avif from "@/assets/img/rob-avatar-480.avif.asset.json";
import avatar960Avif from "@/assets/img/rob-avatar-960.avif.asset.json";
import avatar1024Avif from "@/assets/img/rob-avatar-1024.avif.asset.json";
import avatar480Webp from "@/assets/img/rob-avatar-480.webp.asset.json";
import avatar960Webp from "@/assets/img/rob-avatar-960.webp.asset.json";
import avatar1024Webp from "@/assets/img/rob-avatar-1024.webp.asset.json";
import realfiSite480Avif from "@/assets/img/realfi-site-home-480.avif.asset.json";
import realfiSite480Webp from "@/assets/img/realfi-site-home-480.webp.asset.json";
import realfiSite960Avif from "@/assets/img/realfi-site-home-960.avif.asset.json";
import realfiSite960Webp from "@/assets/img/realfi-site-home-960.webp.asset.json";
import realfiSite1600Avif from "@/assets/img/realfi-site-home-1600.avif.asset.json";
import realfiSite1600Webp from "@/assets/img/realfi-site-home-1600.webp.asset.json";
import realfiEvent480Avif from "@/assets/img/realfi-token2049-event-480.avif.asset.json";
import realfiEvent480Webp from "@/assets/img/realfi-token2049-event-480.webp.asset.json";
import realfiEvent960Avif from "@/assets/img/realfi-token2049-event-960.avif.asset.json";
import realfiEvent960Webp from "@/assets/img/realfi-token2049-event-960.webp.asset.json";
import realfiEvent1600Avif from "@/assets/img/realfi-token2049-event-1600.avif.asset.json";
import realfiEvent1600Webp from "@/assets/img/realfi-token2049-event-1600.webp.asset.json";
import raiseTeam480Avif from "@/assets/img/raise-team-480.avif.asset.json";
import raiseTeam480Webp from "@/assets/img/raise-team-480.webp.asset.json";
import raiseTeam960Avif from "@/assets/img/raise-team-960.avif.asset.json";
import raiseTeam960Webp from "@/assets/img/raise-team-960.webp.asset.json";
import raiseTeam1600Avif from "@/assets/img/raise-team-1600.avif.asset.json";
import raiseTeam1600Webp from "@/assets/img/raise-team-1600.webp.asset.json";
import swygPortrait480Avif from "@/assets/img/swyg-portrait-480.avif.asset.json";
import swygPortrait480Webp from "@/assets/img/swyg-portrait-480.webp.asset.json";
import swygPortrait960Avif from "@/assets/img/swyg-portrait-960.avif.asset.json";
import swygPortrait960Webp from "@/assets/img/swyg-portrait-960.webp.asset.json";
import swygPortrait1600Avif from "@/assets/img/swyg-portrait-1600.avif.asset.json";
import swygPortrait1600Webp from "@/assets/img/swyg-portrait-1600.webp.asset.json";
import kolzSensayBooth480Avif from "@/assets/img/kolz-sensay-booth-480.avif.asset.json";
import kolzSensayBooth480Webp from "@/assets/img/kolz-sensay-booth-480.webp.asset.json";
import kolzSensayBooth960Avif from "@/assets/img/kolz-sensay-booth-960.avif.asset.json";
import kolzSensayBooth960Webp from "@/assets/img/kolz-sensay-booth-960.webp.asset.json";
import kolzSensayBooth1500Avif from "@/assets/img/kolz-sensay-booth-1500.avif.asset.json";
import kolzSensayBooth1500Webp from "@/assets/img/kolz-sensay-booth-1500.webp.asset.json";
import realfiDashboard480Avif from "@/assets/img/realfi-testnet-dashboard-480.avif.asset.json";
import realfiDashboard480Webp from "@/assets/img/realfi-testnet-dashboard-480.webp.asset.json";
import realfiDashboard960Avif from "@/assets/img/realfi-testnet-dashboard-960.avif.asset.json";
import realfiDashboard960Webp from "@/assets/img/realfi-testnet-dashboard-960.webp.asset.json";
import realfiDashboard1600Avif from "@/assets/img/realfi-testnet-dashboard-1600.avif.asset.json";
import realfiDashboard1600Webp from "@/assets/img/realfi-testnet-dashboard-1600.webp.asset.json";

import visionPro480Avif from "@/assets/img/vision-pro-480.avif.asset.json";
import visionPro960Avif from "@/assets/img/vision-pro-960.avif.asset.json";
import visionPro1440Avif from "@/assets/img/vision-pro-1440.avif.asset.json";
import visionPro480Webp from "@/assets/img/vision-pro-480.webp.asset.json";
import visionPro960Webp from "@/assets/img/vision-pro-960.webp.asset.json";
import visionPro1440Webp from "@/assets/img/vision-pro-1440.webp.asset.json";
import cantonaDoodle480Avif from "@/assets/img/cantona-doodle-480.avif.asset.json";
import cantonaDoodle960Avif from "@/assets/img/cantona-doodle-960.avif.asset.json";
import cantonaDoodle1600Avif from "@/assets/img/cantona-doodle-1600.avif.asset.json";
import cantonaDoodle480Webp from "@/assets/img/cantona-doodle-480.webp.asset.json";
import cantonaDoodle960Webp from "@/assets/img/cantona-doodle-960.webp.asset.json";
import cantonaDoodle1600Webp from "@/assets/img/cantona-doodle-1600.webp.asset.json";
import stockportFamily480Avif from "@/assets/img/stockport-family-480.avif.asset.json";
import stockportFamily960Avif from "@/assets/img/stockport-family-960.avif.asset.json";
import stockportFamily1600Avif from "@/assets/img/stockport-family-1600.avif.asset.json";
import stockportFamily480Webp from "@/assets/img/stockport-family-480.webp.asset.json";
import stockportFamily960Webp from "@/assets/img/stockport-family-960.webp.asset.json";
import stockportFamily1600Webp from "@/assets/img/stockport-family-1600.webp.asset.json";
import ipadTravels480Avif from "@/assets/img/ipad-travels-480.avif.asset.json";
import ipadTravels960Avif from "@/assets/img/ipad-travels-960.avif.asset.json";
import ipadTravels1440Avif from "@/assets/img/ipad-travels-1440.avif.asset.json";
import ipadTravels480Webp from "@/assets/img/ipad-travels-480.webp.asset.json";
import ipadTravels960Webp from "@/assets/img/ipad-travels-960.webp.asset.json";
import ipadTravels1440Webp from "@/assets/img/ipad-travels-1440.webp.asset.json";
import dogSitting480Avif from "@/assets/img/dog-sitting-480.avif.asset.json";
import dogSitting960Avif from "@/assets/img/dog-sitting-960.avif.asset.json";
import dogSitting1600Avif from "@/assets/img/dog-sitting-1600.avif.asset.json";
import dogSitting480Webp from "@/assets/img/dog-sitting-480.webp.asset.json";
import dogSitting960Webp from "@/assets/img/dog-sitting-960.webp.asset.json";
import dogSitting1600Webp from "@/assets/img/dog-sitting-1600.webp.asset.json";
import nettaMusic480Avif from "@/assets/img/netta-music-480.avif.asset.json";
import nettaMusic767Avif from "@/assets/img/netta-music-767.avif.asset.json";
import nettaMusic480Webp from "@/assets/img/netta-music-480.webp.asset.json";
import nettaMusic767Webp from "@/assets/img/netta-music-767.webp.asset.json";

import metabearSamurai480Avif from "@/assets/img/metabear-samurai-480.avif.asset.json";
import metabearSamurai960Avif from "@/assets/img/metabear-samurai-960.avif.asset.json";
import metabearSamurai480Webp from "@/assets/img/metabear-samurai-480.webp.asset.json";
import metabearSamurai960Webp from "@/assets/img/metabear-samurai-960.webp.asset.json";
import metabearUnicorn480Avif from "@/assets/img/metabear-unicorn-480.avif.asset.json";
import metabearUnicorn960Avif from "@/assets/img/metabear-unicorn-960.avif.asset.json";
import metabearUnicorn480Webp from "@/assets/img/metabear-unicorn-480.webp.asset.json";
import metabearUnicorn960Webp from "@/assets/img/metabear-unicorn-960.webp.asset.json";
import nftDog480Avif from "@/assets/img/nft-dog-480.avif.asset.json";
import nftDog600Avif from "@/assets/img/nft-dog-600.avif.asset.json";
import nftDog480Webp from "@/assets/img/nft-dog-480.webp.asset.json";
import nftDog600Webp from "@/assets/img/nft-dog-600.webp.asset.json";
import metabearMage480Avif from "@/assets/img/metabear-mage-480.avif.asset.json";
import metabearMage960Avif from "@/assets/img/metabear-mage-960.avif.asset.json";
import metabearMage480Webp from "@/assets/img/metabear-mage-480.webp.asset.json";
import metabearMage960Webp from "@/assets/img/metabear-mage-960.webp.asset.json";
import habonimDror360Avif from "@/assets/img/habonim-dror-360.avif.asset.json";
import habonimDror360Webp from "@/assets/img/habonim-dror-360.webp.asset.json";
import goldenballsStill480Avif from "@/assets/img/goldenballs-still-480.avif.asset.json";
import goldenballsStill480Webp from "@/assets/img/goldenballs-still-480.webp.asset.json";
import goldenballsStill868Avif from "@/assets/img/goldenballs-still-868.avif.asset.json";
import goldenballsStill868Webp from "@/assets/img/goldenballs-still-868.webp.asset.json";
import boatLicence480Avif from "@/assets/img/boat-licence-480.avif.asset.json";
import boatLicence480Webp from "@/assets/img/boat-licence-480.webp.asset.json";
import boatLicence720Avif from "@/assets/img/boat-licence-720.avif.asset.json";
import boatLicence720Webp from "@/assets/img/boat-licence-720.webp.asset.json";
import amuletCommunityNft480Avif from "@/assets/img/amulet-community-nft-480.avif.asset.json";
import amuletCommunityNft480Webp from "@/assets/img/amulet-community-nft-480.webp.asset.json";
import amuletCommunityNft579Avif from "@/assets/img/amulet-community-nft-579.avif.asset.json";
import amuletCommunityNft579Webp from "@/assets/img/amulet-community-nft-579.webp.asset.json";
import sohoHouse480Avif from "@/assets/img/soho-house-booth-480.avif.asset.json";
import sohoHouse480Webp from "@/assets/img/soho-house-booth-480.webp.asset.json";
import sohoHouse960Avif from "@/assets/img/soho-house-booth-960.avif.asset.json";
import sohoHouse960Webp from "@/assets/img/soho-house-booth-960.webp.asset.json";
import cavernClub480Avif from "@/assets/img/cavern-club-480.avif.asset.json";
import cavernClub480Webp from "@/assets/img/cavern-club-480.webp.asset.json";
import cavernClub960Avif from "@/assets/img/cavern-club-960.avif.asset.json";
import cavernClub960Webp from "@/assets/img/cavern-club-960.webp.asset.json";
import amuletBreakpoint480Avif from "@/assets/img/amulet-breakpoint-banner-480.avif.asset.json";
import amuletBreakpoint480Webp from "@/assets/img/amulet-breakpoint-banner-480.webp.asset.json";
import amuletBreakpoint960Avif from "@/assets/img/amulet-breakpoint-banner-960.avif.asset.json";
import amuletBreakpoint960Webp from "@/assets/img/amulet-breakpoint-banner-960.webp.asset.json";
import amuletBreakpoint1600Avif from "@/assets/img/amulet-breakpoint-banner-1600.avif.asset.json";
import amuletBreakpoint1600Webp from "@/assets/img/amulet-breakpoint-banner-1600.webp.asset.json";
import amuletBreakpointNight480Avif from "@/assets/img/amulet-breakpoint-night-480.avif.asset.json";
import amuletBreakpointNight480Webp from "@/assets/img/amulet-breakpoint-night-480.webp.asset.json";
import amuletBreakpointNight960Avif from "@/assets/img/amulet-breakpoint-night-960.avif.asset.json";
import amuletBreakpointNight960Webp from "@/assets/img/amulet-breakpoint-night-960.webp.asset.json";
import amuletBreakpointNight1600Avif from "@/assets/img/amulet-breakpoint-night-1600.avif.asset.json";
import amuletBreakpointNight1600Webp from "@/assets/img/amulet-breakpoint-night-1600.webp.asset.json";
import amuletSingapore480Avif from "@/assets/img/amulet-tee-singapore-480.avif.asset.json";
import amuletSingapore480Webp from "@/assets/img/amulet-tee-singapore-480.webp.asset.json";
import amuletSingapore960Avif from "@/assets/img/amulet-tee-singapore-960.avif.asset.json";
import amuletSingapore960Webp from "@/assets/img/amulet-tee-singapore-960.webp.asset.json";
import amuletSingapore1600Avif from "@/assets/img/amulet-tee-singapore-1600.avif.asset.json";
import amuletSingapore1600Webp from "@/assets/img/amulet-tee-singapore-1600.webp.asset.json";
import miniFigure480Avif from "@/assets/img/mini-figure-480.avif.asset.json";
import miniFigure480Webp from "@/assets/img/mini-figure-480.webp.asset.json";
import miniFigure960Avif from "@/assets/img/mini-figure-960.avif.asset.json";
import miniFigure960Webp from "@/assets/img/mini-figure-960.webp.asset.json";
import amuletNft310Avif from "@/assets/img/amulet-nft-310.avif.asset.json";
import amuletNft310Webp from "@/assets/img/amulet-nft-310.webp.asset.json";
import nftVisor478Avif from "@/assets/img/nft-visor-478.avif.asset.json";
import nftVisor478Webp from "@/assets/img/nft-visor-478.webp.asset.json";
import greatGrandfather480Avif from "@/assets/img/beyond-great-grandfather-480.avif.asset.json";
import greatGrandfather960Avif from "@/assets/img/beyond-great-grandfather-960.avif.asset.json";
import greatGrandfather1440Avif from "@/assets/img/beyond-great-grandfather-1440.avif.asset.json";
import greatGrandfather480Webp from "@/assets/img/beyond-great-grandfather-480.webp.asset.json";
import greatGrandfather960Webp from "@/assets/img/beyond-great-grandfather-960.webp.asset.json";
import greatGrandfather1440Webp from "@/assets/img/beyond-great-grandfather-1440.webp.asset.json";
import rafGroup480Avif from "@/assets/img/beyond-raf-group-480.avif.asset.json";
import rafGroup960Avif from "@/assets/img/beyond-raf-group-960.avif.asset.json";
import rafGroup1600Avif from "@/assets/img/beyond-raf-group-1600.avif.asset.json";
import rafGroup480Webp from "@/assets/img/beyond-raf-group-480.webp.asset.json";
import rafGroup960Webp from "@/assets/img/beyond-raf-group-960.webp.asset.json";
import rafGroup1600Webp from "@/assets/img/beyond-raf-group-1600.webp.asset.json";
import rafDesert480Avif from "@/assets/img/beyond-raf-desert-480.avif.asset.json";
import rafDesert960Avif from "@/assets/img/beyond-raf-desert-960.avif.asset.json";
import rafDesert1600Avif from "@/assets/img/beyond-raf-desert-1600.avif.asset.json";
import rafDesert480Webp from "@/assets/img/beyond-raf-desert-480.webp.asset.json";
import rafDesert960Webp from "@/assets/img/beyond-raf-desert-960.webp.asset.json";
import rafDesert1600Webp from "@/assets/img/beyond-raf-desert-1600.webp.asset.json";
import familyBaby480Avif from "@/assets/img/beyond-family-baby-480.avif.asset.json";
import familyBaby960Avif from "@/assets/img/beyond-family-baby-960.avif.asset.json";
import familyBaby1440Avif from "@/assets/img/beyond-family-baby-1440.avif.asset.json";
import familyBaby480Webp from "@/assets/img/beyond-family-baby-480.webp.asset.json";
import familyBaby960Webp from "@/assets/img/beyond-family-baby-960.webp.asset.json";
import familyBaby1440Webp from "@/assets/img/beyond-family-baby-1440.webp.asset.json";
import victorianCouple480Avif from "@/assets/img/beyond-victorian-couple-480.avif.asset.json";
import victorianCouple960Avif from "@/assets/img/beyond-victorian-couple-960.avif.asset.json";
import victorianCouple1440Avif from "@/assets/img/beyond-victorian-couple-1440.avif.asset.json";
import victorianCouple480Webp from "@/assets/img/beyond-victorian-couple-480.webp.asset.json";
import victorianCouple960Webp from "@/assets/img/beyond-victorian-couple-960.webp.asset.json";
import victorianCouple1440Webp from "@/assets/img/beyond-victorian-couple-1440.webp.asset.json";
import joycePub480Avif from "@/assets/img/beyond-joyce-pub-480.avif.asset.json";
import joycePub960Avif from "@/assets/img/beyond-joyce-pub-960.avif.asset.json";
import joycePub1600Avif from "@/assets/img/beyond-joyce-pub-1600.avif.asset.json";
import joycePub480Webp from "@/assets/img/beyond-joyce-pub-480.webp.asset.json";
import joycePub960Webp from "@/assets/img/beyond-joyce-pub-960.webp.asset.json";
import joycePub1600Webp from "@/assets/img/beyond-joyce-pub-1600.webp.asset.json";
import weddingInvitation480Avif from "@/assets/img/beyond-wedding-invitation-480.avif.asset.json";
import weddingInvitation960Avif from "@/assets/img/beyond-wedding-invitation-960.avif.asset.json";
import weddingInvitation480Webp from "@/assets/img/beyond-wedding-invitation-480.webp.asset.json";
import weddingInvitation960Webp from "@/assets/img/beyond-wedding-invitation-960.webp.asset.json";
import gigPoster480Avif from "@/assets/img/beyond-gig-poster-480.avif.asset.json";
import gigPoster960Avif from "@/assets/img/beyond-gig-poster-960.avif.asset.json";
import gigPoster1440Avif from "@/assets/img/beyond-gig-poster-1440.avif.asset.json";
import gigPoster480Webp from "@/assets/img/beyond-gig-poster-480.webp.asset.json";
import gigPoster960Webp from "@/assets/img/beyond-gig-poster-960.webp.asset.json";
import gigPoster1440Webp from "@/assets/img/beyond-gig-poster-1440.webp.asset.json";
import ozzyDoodle480Avif from "@/assets/img/beyond-ozzy-doodle-480.avif.asset.json";
import ozzyDoodle960Avif from "@/assets/img/beyond-ozzy-doodle-960.avif.asset.json";
import ozzyDoodle1327Avif from "@/assets/img/beyond-ozzy-doodle-1327.avif.asset.json";
import ozzyDoodle480Webp from "@/assets/img/beyond-ozzy-doodle-480.webp.asset.json";
import ozzyDoodle960Webp from "@/assets/img/beyond-ozzy-doodle-960.webp.asset.json";
import ozzyDoodle1327Webp from "@/assets/img/beyond-ozzy-doodle-1327.webp.asset.json";
import piersBlocked480Avif from "@/assets/img/beyond-piers-blocked-480.avif.asset.json";
import piersBlocked960Avif from "@/assets/img/beyond-piers-blocked-960.avif.asset.json";
import piersBlocked1206Avif from "@/assets/img/beyond-piers-blocked-1206.avif.asset.json";
import piersBlocked480Webp from "@/assets/img/beyond-piers-blocked-480.webp.asset.json";
import piersBlocked960Webp from "@/assets/img/beyond-piers-blocked-960.webp.asset.json";
import piersBlocked1206Webp from "@/assets/img/beyond-piers-blocked-1206.webp.asset.json";
import corrieScript480Avif from "@/assets/img/beyond-corrie-script-480.avif.asset.json";
import corrieScript960Avif from "@/assets/img/beyond-corrie-script-960.avif.asset.json";
import corrieScript1440Avif from "@/assets/img/beyond-corrie-script-1440.avif.asset.json";
import corrieScript480Webp from "@/assets/img/beyond-corrie-script-480.webp.asset.json";
import corrieScript960Webp from "@/assets/img/beyond-corrie-script-960.webp.asset.json";
import corrieScript1440Webp from "@/assets/img/beyond-corrie-script-1440.webp.asset.json";
import tattoos480Avif from "@/assets/img/beyond-tattoos-480.avif.asset.json";
import tattoos960Avif from "@/assets/img/beyond-tattoos-960.avif.asset.json";
import tattoos1600Avif from "@/assets/img/beyond-tattoos-1600.avif.asset.json";
import tattoos480Webp from "@/assets/img/beyond-tattoos-480.webp.asset.json";
import tattoos960Webp from "@/assets/img/beyond-tattoos-960.webp.asset.json";
import tattoos1600Webp from "@/assets/img/beyond-tattoos-1600.webp.asset.json";
import telAvivSeafront480Avif from "@/assets/img/beyond-tel-aviv-seafront-480.avif.asset.json";
import telAvivSeafront960Avif from "@/assets/img/beyond-tel-aviv-seafront-960.avif.asset.json";
import telAvivSeafront1600Avif from "@/assets/img/beyond-tel-aviv-seafront-1600.avif.asset.json";
import telAvivSeafront480Webp from "@/assets/img/beyond-tel-aviv-seafront-480.webp.asset.json";
import telAvivSeafront960Webp from "@/assets/img/beyond-tel-aviv-seafront-960.webp.asset.json";
import telAvivSeafront1600Webp from "@/assets/img/beyond-tel-aviv-seafront-1600.webp.asset.json";
import telAviv468Avif from "@/assets/img/beyond-tel-aviv-468.avif.asset.json";
import telAviv468Webp from "@/assets/img/beyond-tel-aviv-468.webp.asset.json";
import robDog480Avif from "@/assets/img/beyond-rob-dog-480.avif.asset.json";
import robDog960Avif from "@/assets/img/beyond-rob-dog-960.avif.asset.json";
import robDog1200Avif from "@/assets/img/beyond-rob-dog-1200.avif.asset.json";
import robDog480Webp from "@/assets/img/beyond-rob-dog-480.webp.asset.json";
import robDog960Webp from "@/assets/img/beyond-rob-dog-960.webp.asset.json";
import robDog1200Webp from "@/assets/img/beyond-rob-dog-1200.webp.asset.json";
import familyBeach480Avif from "@/assets/img/beyond-family-beach-480.avif.asset.json";
import familyBeach960Avif from "@/assets/img/beyond-family-beach-960.avif.asset.json";
import familyBeach1200Avif from "@/assets/img/beyond-family-beach-1200.avif.asset.json";
import familyBeach480Webp from "@/assets/img/beyond-family-beach-480.webp.asset.json";
import familyBeach960Webp from "@/assets/img/beyond-family-beach-960.webp.asset.json";
import familyBeach1200Webp from "@/assets/img/beyond-family-beach-1200.webp.asset.json";
import archiveCouple480Avif from "@/assets/img/beyond-archive-couple-480.avif.asset.json";
import archiveCouple960Avif from "@/assets/img/beyond-archive-couple-960.avif.asset.json";
import archiveCouple1600Avif from "@/assets/img/beyond-archive-couple-1600.avif.asset.json";
import archiveCouple480Webp from "@/assets/img/beyond-archive-couple-480.webp.asset.json";
import archiveCouple960Webp from "@/assets/img/beyond-archive-couple-960.webp.asset.json";
import archiveCouple1600Webp from "@/assets/img/beyond-archive-couple-1600.webp.asset.json";
import archiveChild480Avif from "@/assets/img/beyond-archive-child-480.avif.asset.json";
import archiveChild960Avif from "@/assets/img/beyond-archive-child-960.avif.asset.json";
import archiveChild1600Avif from "@/assets/img/beyond-archive-child-1600.avif.asset.json";
import archiveChild480Webp from "@/assets/img/beyond-archive-child-480.webp.asset.json";
import archiveChild960Webp from "@/assets/img/beyond-archive-child-960.webp.asset.json";
import archiveChild1600Webp from "@/assets/img/beyond-archive-child-1600.webp.asset.json";
import archiveToast480Avif from "@/assets/img/beyond-archive-toast-480.avif.asset.json";
import archiveToast960Avif from "@/assets/img/beyond-archive-toast-960.avif.asset.json";
import archiveToast1600Avif from "@/assets/img/beyond-archive-toast-1600.avif.asset.json";
import archiveToast480Webp from "@/assets/img/beyond-archive-toast-480.webp.asset.json";
import archiveToast960Webp from "@/assets/img/beyond-archive-toast-960.webp.asset.json";
import archiveToast1600Webp from "@/assets/img/beyond-archive-toast-1600.webp.asset.json";
import testBeatles480Avif from "@/assets/img/mcr-test-beatles-480.avif.asset.json";
import testBeatles960Avif from "@/assets/img/mcr-test-beatles-960.avif.asset.json";
import testBeatles480Webp from "@/assets/img/mcr-test-beatles-480.webp.asset.json";
import testBeatles960Webp from "@/assets/img/mcr-test-beatles-960.webp.asset.json";
import testTakeThat480Avif from "@/assets/img/mcr-test-take-that-480.avif.asset.json";
import testTakeThat960Avif from "@/assets/img/mcr-test-take-that-960.avif.asset.json";
import testTakeThat480Webp from "@/assets/img/mcr-test-take-that-480.webp.asset.json";
import testTakeThat960Webp from "@/assets/img/mcr-test-take-that-960.webp.asset.json";
import testAnfield480Avif from "@/assets/img/mcr-test-anfield-480.avif.asset.json";
import testAnfield960Avif from "@/assets/img/mcr-test-anfield-960.avif.asset.json";
import testAnfield480Webp from "@/assets/img/mcr-test-anfield-480.webp.asset.json";
import testAnfield960Webp from "@/assets/img/mcr-test-anfield-960.webp.asset.json";
import testAltrincham480Avif from "@/assets/img/mcr-test-altrincham-480.avif.asset.json";
import testAltrincham960Avif from "@/assets/img/mcr-test-altrincham-960.avif.asset.json";
import testAltrincham480Webp from "@/assets/img/mcr-test-altrincham-480.webp.asset.json";
import testAltrincham960Webp from "@/assets/img/mcr-test-altrincham-960.webp.asset.json";
import testGerrard480Avif from "@/assets/img/mcr-test-gerrard-480.avif.asset.json";
import testGerrard960Avif from "@/assets/img/mcr-test-gerrard-960.avif.asset.json";
import testGerrard480Webp from "@/assets/img/mcr-test-gerrard-480.webp.asset.json";
import testGerrard960Webp from "@/assets/img/mcr-test-gerrard-960.webp.asset.json";
import testNorwood480Avif from "@/assets/img/mcr-test-norwood-480.avif.asset.json";
import testNorwood960Avif from "@/assets/img/mcr-test-norwood-960.avif.asset.json";
import testNorwood480Webp from "@/assets/img/mcr-test-norwood-480.webp.asset.json";
import testNorwood960Webp from "@/assets/img/mcr-test-norwood-960.webp.asset.json";
import testPicasso446Avif from "@/assets/img/mcr-test-picasso-446.avif.asset.json";
import testPicasso446Webp from "@/assets/img/mcr-test-picasso-446.webp.asset.json";
import testLowry466Avif from "@/assets/img/mcr-test-lowry-466.avif.asset.json";
import testLowry466Webp from "@/assets/img/mcr-test-lowry-466.webp.asset.json";
import testPankhurst480Avif from "@/assets/img/mcr-test-pankhurst-480.avif.asset.json";
import testPankhurst960Avif from "@/assets/img/mcr-test-pankhurst-960.avif.asset.json";
import testPankhurst480Webp from "@/assets/img/mcr-test-pankhurst-480.webp.asset.json";
import testPankhurst960Webp from "@/assets/img/mcr-test-pankhurst-960.webp.asset.json";
import testPostcard480Avif from "@/assets/img/mcr-test-postcard-480.avif.asset.json";
import testPostcard960Avif from "@/assets/img/mcr-test-postcard-960.avif.asset.json";
import testPostcard480Webp from "@/assets/img/mcr-test-postcard-480.webp.asset.json";
import testPostcard960Webp from "@/assets/img/mcr-test-postcard-960.webp.asset.json";
import youngRob480Avif from "@/assets/img/beyond-young-rob-480.avif.asset.json";
import youngRob960Avif from "@/assets/img/beyond-young-rob-960.avif.asset.json";
import youngRob1600Avif from "@/assets/img/beyond-young-rob-1600.avif.asset.json";
import youngRob480Webp from "@/assets/img/beyond-young-rob-480.webp.asset.json";
import youngRob960Webp from "@/assets/img/beyond-young-rob-960.webp.asset.json";
import youngRob1600Webp from "@/assets/img/beyond-young-rob-1600.webp.asset.json";
import lotteDezso480Avif from "@/assets/img/beyond-lotte-dezso-480.avif.asset.json";
import lotteDezso960Avif from "@/assets/img/beyond-lotte-dezso-960.avif.asset.json";
import lotteDezso1440Avif from "@/assets/img/beyond-lotte-dezso-1440.avif.asset.json";
import lotteDezso480Webp from "@/assets/img/beyond-lotte-dezso-480.webp.asset.json";
import lotteDezso960Webp from "@/assets/img/beyond-lotte-dezso-960.webp.asset.json";
import lotteDezso1440Webp from "@/assets/img/beyond-lotte-dezso-1440.webp.asset.json";
import portraitCap480Avif from "@/assets/img/beyond-portrait-cap-480.avif.asset.json";
import portraitCap960Avif from "@/assets/img/beyond-portrait-cap-960.avif.asset.json";
import portraitCap1440Avif from "@/assets/img/beyond-portrait-cap-1440.avif.asset.json";
import portraitCap480Webp from "@/assets/img/beyond-portrait-cap-480.webp.asset.json";
import portraitCap960Webp from "@/assets/img/beyond-portrait-cap-960.webp.asset.json";
import portraitCap1440Webp from "@/assets/img/beyond-portrait-cap-1440.webp.asset.json";
import benchLaugh480Avif from "@/assets/img/beyond-bench-laugh-480.avif.asset.json";
import benchLaugh960Avif from "@/assets/img/beyond-bench-laugh-960.avif.asset.json";
import benchLaugh1440Avif from "@/assets/img/beyond-bench-laugh-1440.avif.asset.json";
import benchLaugh480Webp from "@/assets/img/beyond-bench-laugh-480.webp.asset.json";
import benchLaugh960Webp from "@/assets/img/beyond-bench-laugh-960.webp.asset.json";
import benchLaugh1440Webp from "@/assets/img/beyond-bench-laugh-1440.webp.asset.json";
import barcelonaPort480Avif from "@/assets/img/beyond-barcelona-port-480.avif.asset.json";
import barcelonaPort960Avif from "@/assets/img/beyond-barcelona-port-960.avif.asset.json";
import barcelonaPort1440Avif from "@/assets/img/beyond-barcelona-port-1440.avif.asset.json";
import barcelonaPort480Webp from "@/assets/img/beyond-barcelona-port-480.webp.asset.json";
import barcelonaPort960Webp from "@/assets/img/beyond-barcelona-port-960.webp.asset.json";
import barcelonaPort1440Webp from "@/assets/img/beyond-barcelona-port-1440.webp.asset.json";
import portraitHome480Avif from "@/assets/img/beyond-portrait-home-480.avif.asset.json";
import portraitHome768Avif from "@/assets/img/beyond-portrait-home-768.avif.asset.json";
import portraitHome480Webp from "@/assets/img/beyond-portrait-home-480.webp.asset.json";
import portraitHome768Webp from "@/assets/img/beyond-portrait-home-768.webp.asset.json";
import bambooGarden480Avif from "@/assets/img/beyond-bamboo-garden-480.avif.asset.json";
import bambooGarden960Avif from "@/assets/img/beyond-bamboo-garden-960.avif.asset.json";
import bambooGarden1440Avif from "@/assets/img/beyond-bamboo-garden-1440.avif.asset.json";
import bambooGarden480Webp from "@/assets/img/beyond-bamboo-garden-480.webp.asset.json";
import bambooGarden960Webp from "@/assets/img/beyond-bamboo-garden-960.webp.asset.json";
import bambooGarden1440Webp from "@/assets/img/beyond-bamboo-garden-1440.webp.asset.json";
import redStarShirt480Avif from "@/assets/img/beyond-red-star-shirt-480.avif.asset.json";
import redStarShirt960Avif from "@/assets/img/beyond-red-star-shirt-960.avif.asset.json";
import redStarShirt1440Avif from "@/assets/img/beyond-red-star-shirt-1440.avif.asset.json";
import redStarShirt480Webp from "@/assets/img/beyond-red-star-shirt-480.webp.asset.json";
import redStarShirt960Webp from "@/assets/img/beyond-red-star-shirt-960.webp.asset.json";
import redStarShirt1440Webp from "@/assets/img/beyond-red-star-shirt-1440.webp.asset.json";
import stockportLike480Avif from "@/assets/img/beyond-stockport-like-480.avif.asset.json";
import stockportLike960Avif from "@/assets/img/beyond-stockport-like-960.avif.asset.json";
import stockportLike1206Avif from "@/assets/img/beyond-stockport-like-1206.avif.asset.json";
import stockportLike480Webp from "@/assets/img/beyond-stockport-like-480.webp.asset.json";
import stockportLike960Webp from "@/assets/img/beyond-stockport-like-960.webp.asset.json";
import stockportLike1206Webp from "@/assets/img/beyond-stockport-like-1206.webp.asset.json";
import dezsoBand480Avif from "@/assets/img/beyond-dezso-band-480.avif.asset.json";
import dezsoBand960Avif from "@/assets/img/beyond-dezso-band-960.avif.asset.json";
import dezsoBand1600Avif from "@/assets/img/beyond-dezso-band-1600.avif.asset.json";
import dezsoBand480Webp from "@/assets/img/beyond-dezso-band-480.webp.asset.json";
import dezsoBand960Webp from "@/assets/img/beyond-dezso-band-960.webp.asset.json";
import dezsoBand1600Webp from "@/assets/img/beyond-dezso-band-1600.webp.asset.json";
import oneLove480Avif from "@/assets/img/beyond-one-love-480.avif.asset.json";
import oneLove750Avif from "@/assets/img/beyond-one-love-750.avif.asset.json";
import oneLove480Webp from "@/assets/img/beyond-one-love-480.webp.asset.json";
import oneLove750Webp from "@/assets/img/beyond-one-love-750.webp.asset.json";
import starmerPost480Avif from "@/assets/img/beyond-starmer-post-480.avif.asset.json";
import starmerPost960Avif from "@/assets/img/beyond-starmer-post-960.avif.asset.json";
import starmerPost1206Avif from "@/assets/img/beyond-starmer-post-1206.avif.asset.json";
import starmerPost480Webp from "@/assets/img/beyond-starmer-post-480.webp.asset.json";
import starmerPost960Webp from "@/assets/img/beyond-starmer-post-960.webp.asset.json";
import starmerPost1206Webp from "@/assets/img/beyond-starmer-post-1206.webp.asset.json";

export type ImageVariant = { w: number; url: string };
export type ImageSet = {
  width: number;
  height: number;
  avif: ImageVariant[];
  webp: ImageVariant[];
};

export const IMAGES = {
  hero: {
    width: 1440,
    height: 1920,
    avif: [
      { w: 480, url: hero480Avif.url },
      { w: 960, url: hero960Avif.url },
      { w: 1440, url: hero1440Avif.url },
    ],
    webp: [
      { w: 480, url: hero480Webp.url },
      { w: 960, url: hero960Webp.url },
      { w: 1440, url: hero1440Webp.url },
    ],
  },
  kolzTeam: {
    width: 1600,
    height: 1067,
    avif: [
      { w: 480, url: kolzTeam480Avif.url },
      { w: 960, url: kolzTeam960Avif.url },
      { w: 1600, url: kolzTeam1600Avif.url },
    ],
    webp: [
      { w: 480, url: kolzTeam480Webp.url },
      { w: 960, url: kolzTeam960Webp.url },
      { w: 1600, url: kolzTeam1600Webp.url },
    ],
  },
  amuletTeam: {
    width: 960,
    height: 1280,
    avif: [
      { w: 480, url: amuletTeam480Avif.url },
      { w: 960, url: amuletTeam960Avif.url },
    ],
    webp: [
      { w: 480, url: amuletTeam480Webp.url },
      { w: 960, url: amuletTeam960Webp.url },
    ],
  },
  amuletPartner: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: amuletPartner480Avif.url },
      { w: 960, url: amuletPartner960Avif.url },
      { w: 1600, url: amuletPartner1600Avif.url },
    ],
    webp: [
      { w: 480, url: amuletPartner480Webp.url },
      { w: 960, url: amuletPartner960Webp.url },
      { w: 1600, url: amuletPartner1600Webp.url },
    ],
  },
  amuletEvent: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: amuletEvent480Avif.url },
      { w: 960, url: amuletEvent960Avif.url },
      { w: 1600, url: amuletEvent1600Avif.url },
    ],
    webp: [
      { w: 480, url: amuletEvent480Webp.url },
      { w: 960, url: amuletEvent960Webp.url },
      { w: 1600, url: amuletEvent1600Webp.url },
    ],
  },
  pondoPrize: {
    width: 1600,
    height: 1200,
    avif: [
      { w: 480, url: pondoPrize480Avif.url },
      { w: 960, url: pondoPrize960Avif.url },
      { w: 1600, url: pondoPrize1600Avif.url },
    ],
    webp: [
      { w: 480, url: pondoPrize480Webp.url },
      { w: 960, url: pondoPrize960Webp.url },
      { w: 1600, url: pondoPrize1600Webp.url },
    ],
  },
  pondoBooth: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: pondoBooth480Avif.url },
      { w: 960, url: pondoBooth960Avif.url },
      { w: 1600, url: pondoBooth1600Avif.url },
    ],
    webp: [
      { w: 480, url: pondoBooth480Webp.url },
      { w: 960, url: pondoBooth960Webp.url },
      { w: 1600, url: pondoBooth1600Webp.url },
    ],
  },
  speakingPanel: {
    width: 1600,
    height: 1200,
    avif: [
      { w: 480, url: speakingPanel480Avif.url },
      { w: 960, url: speakingPanel960Avif.url },
      { w: 1600, url: speakingPanel1600Avif.url },
    ],
    webp: [
      { w: 480, url: speakingPanel480Webp.url },
      { w: 960, url: speakingPanel960Webp.url },
      { w: 1600, url: speakingPanel1600Webp.url },
    ],
  },
  kolzBooth: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: kolzBooth480Avif.url },
      { w: 960, url: kolzBooth960Avif.url },
      { w: 1600, url: kolzBooth1600Avif.url },
    ],
    webp: [
      { w: 480, url: kolzBooth480Webp.url },
      { w: 960, url: kolzBooth960Webp.url },
      { w: 1600, url: kolzBooth1600Webp.url },
    ],
  },
  avatar: {
    width: 1024,
    height: 1536,
    avif: [
      { w: 480, url: avatar480Avif.url },
      { w: 960, url: avatar960Avif.url },
      { w: 1024, url: avatar1024Avif.url },
    ],
    webp: [
      { w: 480, url: avatar480Webp.url },
      { w: 960, url: avatar960Webp.url },
      { w: 1024, url: avatar1024Webp.url },
    ],
  },
  realfiSite: {
    width: 1600,
    height: 875,
    avif: [
      { w: 480, url: realfiSite480Avif.url },
      { w: 960, url: realfiSite960Avif.url },
      { w: 1600, url: realfiSite1600Avif.url },
    ],
    webp: [
      { w: 480, url: realfiSite480Webp.url },
      { w: 960, url: realfiSite960Webp.url },
      { w: 1600, url: realfiSite1600Webp.url },
    ],
  },
  realfiEvent: {
    width: 1600,
    height: 1205,
    avif: [
      { w: 480, url: realfiEvent480Avif.url },
      { w: 960, url: realfiEvent960Avif.url },
      { w: 1600, url: realfiEvent1600Avif.url },
    ],
    webp: [
      { w: 480, url: realfiEvent480Webp.url },
      { w: 960, url: realfiEvent960Webp.url },
      { w: 1600, url: realfiEvent1600Webp.url },
    ],
  },
  raiseTeam: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: raiseTeam480Avif.url },
      { w: 960, url: raiseTeam960Avif.url },
      { w: 1600, url: raiseTeam1600Avif.url },
    ],
    webp: [
      { w: 480, url: raiseTeam480Webp.url },
      { w: 960, url: raiseTeam960Webp.url },
      { w: 1600, url: raiseTeam1600Webp.url },
    ],
  },
  swygPortrait: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: swygPortrait480Avif.url },
      { w: 960, url: swygPortrait960Avif.url },
      { w: 1600, url: swygPortrait1600Avif.url },
    ],
    webp: [
      { w: 480, url: swygPortrait480Webp.url },
      { w: 960, url: swygPortrait960Webp.url },
      { w: 1600, url: swygPortrait1600Webp.url },
    ],
  },
  kolzSensayBooth: {
    width: 1500,
    height: 2000,
    avif: [
      { w: 480, url: kolzSensayBooth480Avif.url },
      { w: 960, url: kolzSensayBooth960Avif.url },
      { w: 1500, url: kolzSensayBooth1500Avif.url },
    ],
    webp: [
      { w: 480, url: kolzSensayBooth480Webp.url },
      { w: 960, url: kolzSensayBooth960Webp.url },
      { w: 1500, url: kolzSensayBooth1500Webp.url },
    ],
  },
  realfiDashboard: {
    width: 1600,
    height: 862,
    avif: [
      { w: 480, url: realfiDashboard480Avif.url },
      { w: 960, url: realfiDashboard960Avif.url },
      { w: 1600, url: realfiDashboard1600Avif.url },
    ],
    webp: [
      { w: 480, url: realfiDashboard480Webp.url },
      { w: 960, url: realfiDashboard960Webp.url },
      { w: 1600, url: realfiDashboard1600Webp.url },
    ],
  },
  visionPro: {
    width: 1440,
    height: 1920,
    avif: [
      { w: 480, url: visionPro480Avif.url },
      { w: 960, url: visionPro960Avif.url },
      { w: 1440, url: visionPro1440Avif.url },
    ],
    webp: [
      { w: 480, url: visionPro480Webp.url },
      { w: 960, url: visionPro960Webp.url },
      { w: 1440, url: visionPro1440Webp.url },
    ],
  },
  cantonaDoodle: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: cantonaDoodle480Avif.url },
      { w: 960, url: cantonaDoodle960Avif.url },
      { w: 1600, url: cantonaDoodle1600Avif.url },
    ],
    webp: [
      { w: 480, url: cantonaDoodle480Webp.url },
      { w: 960, url: cantonaDoodle960Webp.url },
      { w: 1600, url: cantonaDoodle1600Webp.url },
    ],
  },
  stockportFamily: {
    width: 1600,
    height: 1200,
    avif: [
      { w: 480, url: stockportFamily480Avif.url },
      { w: 960, url: stockportFamily960Avif.url },
      { w: 1600, url: stockportFamily1600Avif.url },
    ],
    webp: [
      { w: 480, url: stockportFamily480Webp.url },
      { w: 960, url: stockportFamily960Webp.url },
      { w: 1600, url: stockportFamily1600Webp.url },
    ],
  },
  ipadTravels: {
    width: 1440,
    height: 1920,
    avif: [
      { w: 480, url: ipadTravels480Avif.url },
      { w: 960, url: ipadTravels960Avif.url },
      { w: 1440, url: ipadTravels1440Avif.url },
    ],
    webp: [
      { w: 480, url: ipadTravels480Webp.url },
      { w: 960, url: ipadTravels960Webp.url },
      { w: 1440, url: ipadTravels1440Webp.url },
    ],
  },
  dogSitting: {
    width: 1600,
    height: 2133,
    avif: [
      { w: 480, url: dogSitting480Avif.url },
      { w: 960, url: dogSitting960Avif.url },
      { w: 1600, url: dogSitting1600Avif.url },
    ],
    webp: [
      { w: 480, url: dogSitting480Webp.url },
      { w: 960, url: dogSitting960Webp.url },
      { w: 1600, url: dogSitting1600Webp.url },
    ],
  },
  nettaMusic: {
    width: 767,
    height: 887,
    avif: [
      { w: 480, url: nettaMusic480Avif.url },
      { w: 767, url: nettaMusic767Avif.url },
    ],
    webp: [
      { w: 480, url: nettaMusic480Webp.url },
      { w: 767, url: nettaMusic767Webp.url },
    ],
  },
  metabearSamurai: {
    width: 1072, height: 1073,
    avif: [{ w: 480, url: metabearSamurai480Avif.url }, { w: 960, url: metabearSamurai960Avif.url }],
    webp: [{ w: 480, url: metabearSamurai480Webp.url }, { w: 960, url: metabearSamurai960Webp.url }],
  },
  metabearUnicorn: {
    width: 1087, height: 1075,
    avif: [{ w: 480, url: metabearUnicorn480Avif.url }, { w: 960, url: metabearUnicorn960Avif.url }],
    webp: [{ w: 480, url: metabearUnicorn480Webp.url }, { w: 960, url: metabearUnicorn960Webp.url }],
  },
  nftDog: {
    width: 600, height: 600,
    avif: [{ w: 480, url: nftDog480Avif.url }, { w: 600, url: nftDog600Avif.url }],
    webp: [{ w: 480, url: nftDog480Webp.url }, { w: 600, url: nftDog600Webp.url }],
  },
  metabearMage: {
    width: 1079, height: 1098,
    avif: [{ w: 480, url: metabearMage480Avif.url }, { w: 960, url: metabearMage960Avif.url }],
    webp: [{ w: 480, url: metabearMage480Webp.url }, { w: 960, url: metabearMage960Webp.url }],
  },
  amuletNft: {
    width: 310, height: 414,
    avif: [{ w: 310, url: amuletNft310Avif.url }],
    webp: [{ w: 310, url: amuletNft310Webp.url }],
  },
  nftVisor: {
    width: 478, height: 515,
    avif: [{ w: 478, url: nftVisor478Avif.url }],
    webp: [{ w: 478, url: nftVisor478Webp.url }],
  },
  habonimDror: {
    width: 360, height: 270,
    avif: [{ w: 360, url: habonimDror360Avif.url }],
    webp: [{ w: 360, url: habonimDror360Webp.url }],
  },
  goldenballsStill: {
    width: 868, height: 428,
    avif: [{ w: 480, url: goldenballsStill480Avif.url }, { w: 868, url: goldenballsStill868Avif.url }],
    webp: [{ w: 480, url: goldenballsStill480Webp.url }, { w: 868, url: goldenballsStill868Webp.url }],
  },
  boatLicence: {
    width: 720, height: 958,
    avif: [{ w: 480, url: boatLicence480Avif.url }, { w: 720, url: boatLicence720Avif.url }],
    webp: [{ w: 480, url: boatLicence480Webp.url }, { w: 720, url: boatLicence720Webp.url }],
  },
  amuletCommunityNft: {
    width: 579, height: 598,
    avif: [{ w: 480, url: amuletCommunityNft480Avif.url }, { w: 579, url: amuletCommunityNft579Avif.url }],
    webp: [{ w: 480, url: amuletCommunityNft480Webp.url }, { w: 579, url: amuletCommunityNft579Webp.url }],
  },
  sohoHouse: {
    width: 3024, height: 4032,
    avif: [{ w: 480, url: sohoHouse480Avif.url }, { w: 960, url: sohoHouse960Avif.url }],
    webp: [{ w: 480, url: sohoHouse480Webp.url }, { w: 960, url: sohoHouse960Webp.url }],
  },
  cavernClub: {
    width: 1170, height: 1155,
    avif: [{ w: 480, url: cavernClub480Avif.url }, { w: 960, url: cavernClub960Avif.url }],
    webp: [{ w: 480, url: cavernClub480Webp.url }, { w: 960, url: cavernClub960Webp.url }],
  },
  amuletBreakpoint: {
    width: 3024, height: 4032,
    avif: [{ w: 480, url: amuletBreakpoint480Avif.url }, { w: 960, url: amuletBreakpoint960Avif.url }, { w: 1600, url: amuletBreakpoint1600Avif.url }],
    webp: [{ w: 480, url: amuletBreakpoint480Webp.url }, { w: 960, url: amuletBreakpoint960Webp.url }, { w: 1600, url: amuletBreakpoint1600Webp.url }],
  },
  amuletBreakpointNight: {
    width: 3024, height: 4032,
    avif: [{ w: 480, url: amuletBreakpointNight480Avif.url }, { w: 960, url: amuletBreakpointNight960Avif.url }, { w: 1600, url: amuletBreakpointNight1600Avif.url }],
    webp: [{ w: 480, url: amuletBreakpointNight480Webp.url }, { w: 960, url: amuletBreakpointNight960Webp.url }, { w: 1600, url: amuletBreakpointNight1600Webp.url }],
  },
  amuletSingapore: {
    width: 4032, height: 3024,
    avif: [{ w: 480, url: amuletSingapore480Avif.url }, { w: 960, url: amuletSingapore960Avif.url }, { w: 1600, url: amuletSingapore1600Avif.url }],
    webp: [{ w: 480, url: amuletSingapore480Webp.url }, { w: 960, url: amuletSingapore960Webp.url }, { w: 1600, url: amuletSingapore1600Webp.url }],
  },
  miniFigure: {
    width: 1080, height: 1350,
    avif: [{ w: 480, url: miniFigure480Avif.url }, { w: 960, url: miniFigure960Avif.url }],
    webp: [{ w: 480, url: miniFigure480Webp.url }, { w: 960, url: miniFigure960Webp.url }],
  },
  greatGrandfather: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: greatGrandfather480Avif.url }, { w: 960, url: greatGrandfather960Avif.url }, { w: 1440, url: greatGrandfather1440Avif.url }],
    webp: [{ w: 480, url: greatGrandfather480Webp.url }, { w: 960, url: greatGrandfather960Webp.url }, { w: 1440, url: greatGrandfather1440Webp.url }],
  },
  rafGroup: {
    width: 1600, height: 1200,
    avif: [{ w: 480, url: rafGroup480Avif.url }, { w: 960, url: rafGroup960Avif.url }, { w: 1600, url: rafGroup1600Avif.url }],
    webp: [{ w: 480, url: rafGroup480Webp.url }, { w: 960, url: rafGroup960Webp.url }, { w: 1600, url: rafGroup1600Webp.url }],
  },
  rafDesert: {
    width: 1600, height: 1200,
    avif: [{ w: 480, url: rafDesert480Avif.url }, { w: 960, url: rafDesert960Avif.url }, { w: 1600, url: rafDesert1600Avif.url }],
    webp: [{ w: 480, url: rafDesert480Webp.url }, { w: 960, url: rafDesert960Webp.url }, { w: 1600, url: rafDesert1600Webp.url }],
  },
  familyBaby: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: familyBaby480Avif.url }, { w: 960, url: familyBaby960Avif.url }, { w: 1440, url: familyBaby1440Avif.url }],
    webp: [{ w: 480, url: familyBaby480Webp.url }, { w: 960, url: familyBaby960Webp.url }, { w: 1440, url: familyBaby1440Webp.url }],
  },
  victorianCouple: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: victorianCouple480Avif.url }, { w: 960, url: victorianCouple960Avif.url }, { w: 1440, url: victorianCouple1440Avif.url }],
    webp: [{ w: 480, url: victorianCouple480Webp.url }, { w: 960, url: victorianCouple960Webp.url }, { w: 1440, url: victorianCouple1440Webp.url }],
  },
  joycePub: {
    width: 1600, height: 1200,
    avif: [{ w: 480, url: joycePub480Avif.url }, { w: 960, url: joycePub960Avif.url }, { w: 1600, url: joycePub1600Avif.url }],
    webp: [{ w: 480, url: joycePub480Webp.url }, { w: 960, url: joycePub960Webp.url }, { w: 1600, url: joycePub1600Webp.url }],
  },
  weddingInvitation: {
    width: 960, height: 1059,
    avif: [{ w: 480, url: weddingInvitation480Avif.url }, { w: 960, url: weddingInvitation960Avif.url }],
    webp: [{ w: 480, url: weddingInvitation480Webp.url }, { w: 960, url: weddingInvitation960Webp.url }],
  },
  gigPoster: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: gigPoster480Avif.url }, { w: 960, url: gigPoster960Avif.url }, { w: 1440, url: gigPoster1440Avif.url }],
    webp: [{ w: 480, url: gigPoster480Webp.url }, { w: 960, url: gigPoster960Webp.url }, { w: 1440, url: gigPoster1440Webp.url }],
  },
  ozzyDoodle: {
    width: 1327, height: 1161,
    avif: [{ w: 480, url: ozzyDoodle480Avif.url }, { w: 960, url: ozzyDoodle960Avif.url }, { w: 1327, url: ozzyDoodle1327Avif.url }],
    webp: [{ w: 480, url: ozzyDoodle480Webp.url }, { w: 960, url: ozzyDoodle960Webp.url }, { w: 1327, url: ozzyDoodle1327Webp.url }],
  },
  piersBlocked: {
    width: 1206, height: 500,
    avif: [{ w: 480, url: piersBlocked480Avif.url }, { w: 960, url: piersBlocked960Avif.url }, { w: 1206, url: piersBlocked1206Avif.url }],
    webp: [{ w: 480, url: piersBlocked480Webp.url }, { w: 960, url: piersBlocked960Webp.url }, { w: 1206, url: piersBlocked1206Webp.url }],
  },
  corrieScript: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: corrieScript480Avif.url }, { w: 960, url: corrieScript960Avif.url }, { w: 1440, url: corrieScript1440Avif.url }],
    webp: [{ w: 480, url: corrieScript480Webp.url }, { w: 960, url: corrieScript960Webp.url }, { w: 1440, url: corrieScript1440Webp.url }],
  },
  tattoos: {
    width: 1600, height: 2133,
    avif: [{ w: 480, url: tattoos480Avif.url }, { w: 960, url: tattoos960Avif.url }, { w: 1600, url: tattoos1600Avif.url }],
    webp: [{ w: 480, url: tattoos480Webp.url }, { w: 960, url: tattoos960Webp.url }, { w: 1600, url: tattoos1600Webp.url }],
  },
  telAvivSeafront: {
    width: 1600, height: 1067,
    avif: [{ w: 480, url: telAvivSeafront480Avif.url }, { w: 960, url: telAvivSeafront960Avif.url }, { w: 1600, url: telAvivSeafront1600Avif.url }],
    webp: [{ w: 480, url: telAvivSeafront480Webp.url }, { w: 960, url: telAvivSeafront960Webp.url }, { w: 1600, url: telAvivSeafront1600Webp.url }],
  },
  telAviv: {
    width: 468, height: 1024,
    avif: [{ w: 468, url: telAviv468Avif.url }],
    webp: [{ w: 468, url: telAviv468Webp.url }],
  },
  robDog: {
    width: 1200, height: 1600,
    avif: [{ w: 480, url: robDog480Avif.url }, { w: 960, url: robDog960Avif.url }, { w: 1200, url: robDog1200Avif.url }],
    webp: [{ w: 480, url: robDog480Webp.url }, { w: 960, url: robDog960Webp.url }, { w: 1200, url: robDog1200Webp.url }],
  },
  familyBeach: {
    width: 1200, height: 1600,
    avif: [{ w: 480, url: familyBeach480Avif.url }, { w: 960, url: familyBeach960Avif.url }, { w: 1200, url: familyBeach1200Avif.url }],
    webp: [{ w: 480, url: familyBeach480Webp.url }, { w: 960, url: familyBeach960Webp.url }, { w: 1200, url: familyBeach1200Webp.url }],
  },
  archiveCouple: {
    width: 1600, height: 1200,
    avif: [{ w: 480, url: archiveCouple480Avif.url }, { w: 960, url: archiveCouple960Avif.url }, { w: 1600, url: archiveCouple1600Avif.url }],
    webp: [{ w: 480, url: archiveCouple480Webp.url }, { w: 960, url: archiveCouple960Webp.url }, { w: 1600, url: archiveCouple1600Webp.url }],
  },
  archiveChild: {
    width: 1600, height: 2133,
    avif: [{ w: 480, url: archiveChild480Avif.url }, { w: 960, url: archiveChild960Avif.url }, { w: 1600, url: archiveChild1600Avif.url }],
    webp: [{ w: 480, url: archiveChild480Webp.url }, { w: 960, url: archiveChild960Webp.url }, { w: 1600, url: archiveChild1600Webp.url }],
  },
  archiveToast: {
    width: 1600, height: 2133,
    avif: [{ w: 480, url: archiveToast480Avif.url }, { w: 960, url: archiveToast960Avif.url }, { w: 1600, url: archiveToast1600Avif.url }],
    webp: [{ w: 480, url: archiveToast480Webp.url }, { w: 960, url: archiveToast960Webp.url }, { w: 1600, url: archiveToast1600Webp.url }],
  },
  testBeatles: {
    width: 960, height: 678,
    avif: [{ w: 480, url: testBeatles480Avif.url }, { w: 960, url: testBeatles960Avif.url }],
    webp: [{ w: 480, url: testBeatles480Webp.url }, { w: 960, url: testBeatles960Webp.url }],
  },
  testTakeThat: {
    width: 960, height: 673,
    avif: [{ w: 480, url: testTakeThat480Avif.url }, { w: 960, url: testTakeThat960Avif.url }],
    webp: [{ w: 480, url: testTakeThat480Webp.url }, { w: 960, url: testTakeThat960Webp.url }],
  },
  testAnfield: {
    width: 960, height: 708,
    avif: [{ w: 480, url: testAnfield480Avif.url }, { w: 960, url: testAnfield960Avif.url }],
    webp: [{ w: 480, url: testAnfield480Webp.url }, { w: 960, url: testAnfield960Webp.url }],
  },
  testAltrincham: {
    width: 960, height: 640,
    avif: [{ w: 480, url: testAltrincham480Avif.url }, { w: 960, url: testAltrincham960Avif.url }],
    webp: [{ w: 480, url: testAltrincham480Webp.url }, { w: 960, url: testAltrincham960Webp.url }],
  },
  testGerrard: {
    width: 960, height: 959,
    avif: [{ w: 480, url: testGerrard480Avif.url }, { w: 960, url: testGerrard960Avif.url }],
    webp: [{ w: 480, url: testGerrard480Webp.url }, { w: 960, url: testGerrard960Webp.url }],
  },
  testNorwood: {
    width: 960, height: 1440,
    avif: [{ w: 480, url: testNorwood480Avif.url }, { w: 960, url: testNorwood960Avif.url }],
    webp: [{ w: 480, url: testNorwood480Webp.url }, { w: 960, url: testNorwood960Webp.url }],
  },
  testPicasso: {
    width: 446, height: 619,
    avif: [{ w: 446, url: testPicasso446Avif.url }],
    webp: [{ w: 446, url: testPicasso446Webp.url }],
  },
  testLowry: {
    width: 466, height: 348,
    avif: [{ w: 466, url: testLowry466Avif.url }],
    webp: [{ w: 466, url: testLowry466Webp.url }],
  },
  testPankhurst: {
    width: 960, height: 1266,
    avif: [{ w: 480, url: testPankhurst480Avif.url }, { w: 960, url: testPankhurst960Avif.url }],
    webp: [{ w: 480, url: testPankhurst480Webp.url }, { w: 960, url: testPankhurst960Webp.url }],
  },
  testPostcard: {
    width: 960, height: 609,
    avif: [{ w: 480, url: testPostcard480Avif.url }, { w: 960, url: testPostcard960Avif.url }],
    webp: [{ w: 480, url: testPostcard480Webp.url }, { w: 960, url: testPostcard960Webp.url }],
  },
  youngRob: {
    width: 1600, height: 2133,
    avif: [{ w: 480, url: youngRob480Avif.url }, { w: 960, url: youngRob960Avif.url }, { w: 1600, url: youngRob1600Avif.url }],
    webp: [{ w: 480, url: youngRob480Webp.url }, { w: 960, url: youngRob960Webp.url }, { w: 1600, url: youngRob1600Webp.url }],
  },
  lotteDezso: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: lotteDezso480Avif.url }, { w: 960, url: lotteDezso960Avif.url }, { w: 1440, url: lotteDezso1440Avif.url }],
    webp: [{ w: 480, url: lotteDezso480Webp.url }, { w: 960, url: lotteDezso960Webp.url }, { w: 1440, url: lotteDezso1440Webp.url }],
  },
  portraitCap: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: portraitCap480Avif.url }, { w: 960, url: portraitCap960Avif.url }, { w: 1440, url: portraitCap1440Avif.url }],
    webp: [{ w: 480, url: portraitCap480Webp.url }, { w: 960, url: portraitCap960Webp.url }, { w: 1440, url: portraitCap1440Webp.url }],
  },
  benchLaugh: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: benchLaugh480Avif.url }, { w: 960, url: benchLaugh960Avif.url }, { w: 1440, url: benchLaugh1440Avif.url }],
    webp: [{ w: 480, url: benchLaugh480Webp.url }, { w: 960, url: benchLaugh960Webp.url }, { w: 1440, url: benchLaugh1440Webp.url }],
  },
  barcelonaPort: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: barcelonaPort480Avif.url }, { w: 960, url: barcelonaPort960Avif.url }, { w: 1440, url: barcelonaPort1440Avif.url }],
    webp: [{ w: 480, url: barcelonaPort480Webp.url }, { w: 960, url: barcelonaPort960Webp.url }, { w: 1440, url: barcelonaPort1440Webp.url }],
  },
  portraitHome: {
    width: 768, height: 1024,
    avif: [{ w: 480, url: portraitHome480Avif.url }, { w: 768, url: portraitHome768Avif.url }],
    webp: [{ w: 480, url: portraitHome480Webp.url }, { w: 768, url: portraitHome768Webp.url }],
  },
  bambooGarden: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: bambooGarden480Avif.url }, { w: 960, url: bambooGarden960Avif.url }, { w: 1440, url: bambooGarden1440Avif.url }],
    webp: [{ w: 480, url: bambooGarden480Webp.url }, { w: 960, url: bambooGarden960Webp.url }, { w: 1440, url: bambooGarden1440Webp.url }],
  },
  redStarShirt: {
    width: 1440, height: 1920,
    avif: [{ w: 480, url: redStarShirt480Avif.url }, { w: 960, url: redStarShirt960Avif.url }, { w: 1440, url: redStarShirt1440Avif.url }],
    webp: [{ w: 480, url: redStarShirt480Webp.url }, { w: 960, url: redStarShirt960Webp.url }, { w: 1440, url: redStarShirt1440Webp.url }],
  },
  stockportLike: {
    width: 1206, height: 317,
    avif: [{ w: 480, url: stockportLike480Avif.url }, { w: 960, url: stockportLike960Avif.url }, { w: 1206, url: stockportLike1206Avif.url }],
    webp: [{ w: 480, url: stockportLike480Webp.url }, { w: 960, url: stockportLike960Webp.url }, { w: 1206, url: stockportLike1206Webp.url }],
  },
  dezsoBand: {
    width: 1600, height: 1200,
    avif: [{ w: 480, url: dezsoBand480Avif.url }, { w: 960, url: dezsoBand960Avif.url }, { w: 1600, url: dezsoBand1600Avif.url }],
    webp: [{ w: 480, url: dezsoBand480Webp.url }, { w: 960, url: dezsoBand960Webp.url }, { w: 1600, url: dezsoBand1600Webp.url }],
  },
  oneLove: {
    width: 750, height: 1334,
    avif: [{ w: 480, url: oneLove480Avif.url }, { w: 750, url: oneLove750Avif.url }],
    webp: [{ w: 480, url: oneLove480Webp.url }, { w: 750, url: oneLove750Webp.url }],
  },
  starmerPost: {
    width: 1206, height: 1600,
    avif: [{ w: 480, url: starmerPost480Avif.url }, { w: 960, url: starmerPost960Avif.url }, { w: 1206, url: starmerPost1206Avif.url }],
    webp: [{ w: 480, url: starmerPost480Webp.url }, { w: 960, url: starmerPost960Webp.url }, { w: 1206, url: starmerPost1206Webp.url }],
  },
} satisfies Record<string, ImageSet>;

export function srcSet(variants: ImageVariant[]): string {
  return variants.map((v) => `${v.url} ${v.w}w`).join(", ");
}
