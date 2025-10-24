import { Scene } from './src/Scene.js';
import { Scene404 } from './src/Scean404.js';


//


"use strict";


//


// Global Aliases

const d = document;
const de = d.documentElement;
const w = window;
const b = d.body;


//


const isProduction = b.getAttribute('data-production') == 'true' ? true : false;


//


const debug = false;
let startTime;


//


let loadPage, incomingPage, outgoingPage, firstLoadPage;
firstLoadPage = b.getAttribute('data-current').replace('.php', '')
outgoingPage = firstLoadPage;
b.classList.add('open-' + firstLoadPage)


//


const contentContainer = d.getElementById('content')


//


const transitionDuration = 800;
let transitioning = false;


//


let scrollHandler, updateScrollHandler, scrollTriggerDuration = transitionDuration;


//


let scene, scene404;


//


// Handheld Detection

function isHandheldCheck() {
   return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}
const isHandheld = isHandheldCheck()

b.setAttribute('data-mobile', isHandheld);


//


// Get Mouse Position ( mouse.x / mouse.y )

let mouse = { x: 0, y: 0 };

d.addEventListener('mousemove', (e) => {

   mouse.x = e.clientX; mouse.y = e.clientY;

})


//


w.addEventListener('DOMContentLoaded', () => {


   // DOM Ready



 


   function navigationHandler() {


      b.addEventListener('click', function (e) { // add event to body so on DOM change, event still works 


         if (debug) startTime = performance.now()


         //


         if (e.target.matches('[data-internal-link]') || e.target.matches('[data-external-link]')) {

            e.preventDefault()


            //


            const linkElement = e.target; // get link element

            const linkTarget = linkElement.getAttribute('data-link-target') || linkElement.getAttribute('href') // get link target
            if (!linkTarget) return;


            //


            if (linkElement.hasAttribute('data-header-link')) {
               b.classList.add('view-projects')
            }


            //


            if (e.target.matches('[data-external-link]')) {

               w.open(linkTarget, '_blank') // needs to be a full url..

               return;

            } // e.target.matches('[data-external-link]')


            //


            if (e.target.matches('#back-link') && b.classList.contains('view-projects')) {

               b.classList.remove('view-projects')

               b.classList.add('disable-interaction')

               setTimeout(() => b.classList.remove('disable-interaction'), 1450)

               return;

            }


            //


            loadPage(linkTarget)


         } // if (e.target.matches('[data-internal-link]'))


      }) // b.addEventListener('click')


      //


      loadPage = (linkTarget) => { // split off and exposed to manually run if needed


         if (transitioning) return;
         transitioning = true;


         //


         incomingPage = linkTarget;

         if (incomingPage.startsWith('project')) incomingPage = 'project';
         if (incomingPage == '404') incomingPage = 'error-404';


         if (incomingPage == outgoingPage) {

            if (incomingPage !== 'project' && outgoingPage !== 'project') {

               transitioning = false;
               return;

            }

         }


         //


         b.classList.add('setup-' + incomingPage)


         //


         b.classList.add('loading', 'transitioning')


         //


         b.classList.add('close-' + outgoingPage)


         //


         if (incomingPage == 'home') {

            if (!scene) {

               scene = Scene(() => {

                  scene.startRender()

               })

            } else {

               scene.startRender()

            }

         } else {

            if (scene)
               setTimeout(() => scene.stopRender(), transitionDuration)

         }


         //


         setTimeout(() => loadContent(linkTarget, incomingPage), transitionDuration) // allow page 'close' transitions before loading content


      } // loadPage()    


      //


      async function loadContent(linkTarget, incomingPage) {


         try {

            const response = await fetch(linkTarget + '.php')

            if (!response.ok) throw new Error('Failed to fetch content. Status: ' + response.status)

            const incomingDocument = await response.text()
            const incomingContent = d.createElement('div')
            incomingContent.innerHTML = incomingDocument;


            //


            updatePage(incomingPage, incomingContent, linkTarget)


         } catch (error) {

            console.error(error)

            transitioning = false;

         }


      } // loadContent()


      //


      function updatePage(incomingPage, incomingContent, linkTarget) {


         function updateMeta(incomingContent) {


            const newMetaTitle = incomingContent.querySelector('title').textContent;
            const newMetaDescription = incomingContent.querySelector('meta[name="description"]')?.getAttribute('content')


            //


            const currentMetaTitle = d.querySelector('title')
            const currentMetaDescription = d.querySelector('meta[name="description"]')


            //


            // Replace meta title and description

            if (currentMetaTitle) currentMetaTitle.textContent = newMetaTitle;
            if (currentMetaDescription) {

               currentMetaDescription.setAttribute('content', newMetaDescription)

            } else {

               // Create and append new meta description if one doesn't exist 

               const newMetaDescriptionElement = d.createElement('meta')
               newMetaDescriptionElement.setAttribute('name', 'description')
               newMetaDescriptionElement.setAttribute('content', newMetaDescription)
               dh.appendChild(newMetaDescriptionElement)

            }


         } // updateMeta()


         //


         function updateBrowserState(linkTarget) {


            if (isProduction) {

               const stateObj = { page: linkTarget };
               w.history.pushState(stateObj, '', linkTarget)

            } else {

               const stateObj = { page: linkTarget + '.php' };
               w.history.pushState(stateObj, '', linkTarget + '.php')

            }


         } // updateBrowserState()


         //


         function updateContent(incomingPage, incomingContent) {


            const content = incomingContent.querySelector('#content')

            contentContainer.innerHTML = content.innerHTML;


            //


            const checkMediaLoaded = true;


            //


            if (checkMediaLoaded) {


               const mediaElements = incomingContent.querySelectorAll('img, video')

               if (mediaElements.length > 0) {

                  if (debug) console.log('Processing ' + mediaElements.length + ' Media Elements')


                  let imgIndex = 0;
                  let videoIndex = 0;

                  const mediaLoadPromises = Array.from(mediaElements).map(media => {

                     return new Promise(resolve => {

                        if (media.tagName.toLowerCase() === 'img') {

                           const currentImgIndex = imgIndex++;

                           if (debug) console.log('Processing Image ' + currentImgIndex + ':', media)

                           const imgSrc = media.src;


                           // Check if media src is valid

                           if (!imgSrc || media.getAttribute('src') === '') {

                              if (debug) console.log('Skipping Image ' + currentImgIndex + ' no valid src:', media)
                              resolve()
                              return;

                           }

                           // Check if media file exists

                           fetch(imgSrc, { method: 'HEAD' })

                              .then(response => {

                                 if (!response.ok) throw new Error(`HTTP ${response.status}`)

                                 if (media.complete) {

                                    if (debug) console.log('Image ' + currentImgIndex + ' already loaded:', media)
                                    resolve()

                                 } else {

                                    media.addEventListener('load', () => {

                                       if (debug) console.log('Image ' + currentImgIndex + ' loaded:', media)
                                       resolve()

                                    })

                                    media.addEventListener('error', () => {

                                       if (debug) console.log('Image ' + currentImgIndex + ' error:', media)
                                       resolve()

                                    })

                                 }
                              })

                              .catch(() => {

                                 if (debug) console.log('Skipping Image ' + currentImgIndex + ' not found (404):', media)
                                 resolve()

                              })

                        }

                        else if (media.tagName.toLowerCase() === 'video') {

                           const currentVideoIndex = videoIndex++;

                           if (debug) console.log('Processing Video ' + currentVideoIndex + ':', media)


                           // Check if media src is valid

                           const videoSrc = media.src || media.querySelector('source')?.src;

                           if (!videoSrc) {

                              if (debug) console.log('Skipping Video ' + currentVideoIndex + ' no valid src:', media)
                              resolve()
                              return;

                           }

                           // Check if media file exists

                           fetch(videoSrc, { method: 'HEAD' })

                              .then(response => {

                                 if (!response.ok) throw new Error(`HTTP ${response.status}`)

                                 if (media.readyState >= 3) {

                                    if (debug) console.log('Video ' + currentVideoIndex + ' already loaded:', media)
                                    resolve()

                                 } else {

                                    media.addEventListener('canplaythrough', () => {

                                       if (debug) console.log('Video ' + currentVideoIndex + ' loaded:', media)
                                       resolve()

                                    })

                                    media.addEventListener('error', () => {

                                       if (debug) console.log('Video ' + currentVideoIndex + ' error:', media)
                                       resolve()

                                    })

                                 }

                              })

                              .catch(() => {

                                 if (debug) console.log('Skipping Video ' + currentVideoIndex + ' not found (404):', media)
                                 resolve()

                              })
                        }

                     })

                  })


                  //


                  Promise.all(mediaLoadPromises)

                     .then(() => {

                        if (debug) console.log('All media loaded')

                        completeTransition(incomingPage)

                     })
                     .catch(err => console.error('Error waiting for media to load:', err))


               } else {

                  if (debug) console.log('No Media Found')

                  completeTransition(incomingPage)

               } // if mediaElements.length > 0


            } else {

               completeTransition(incomingPage)

            } // if (checkMediaLoaded)


            function completeTransition(incomingPage) {


               requestAnimationFrame(() => {

                  onContentLoaded(incomingPage)

               })

               if (debug) console.log('Running onContentLoaded()')


            } // completeTransition()


         } // updateContent()


         //


         updateMeta(incomingContent)
         updateBrowserState(linkTarget)
         updateContent(incomingPage, incomingContent)


      } // updatePage()


      //


      function onContentLoaded(incomingPage) {


         // Complete Transition


         w.scrollTo(0, 0)


         //


         b.setAttribute('data-current', incomingPage) // manually update current page

         b.classList.remove(outgoingPage)
         b.classList.add(incomingPage)
         b.classList.add('open-' + incomingPage)
         b.classList.remove('loading', 'open-' + outgoingPage, 'close-' + outgoingPage)


         //


         if (incomingPage == 'error-404') scene404 = Scene404()


         //


         b.classList.add('disable-interaction')

         setTimeout(() => b.classList.remove('disable-interaction'), 1450)



         // Transition completed ( + housekeeping )


         setTimeout(() => {

            transitioning = false;
            b.classList.remove('intro')
            b.classList.remove('transitioning', 'setup-' + incomingPage, 'open-' + incomingPage)

            outgoingPage = incomingPage;

            if (outgoingPage.startsWith('project-')) outgoingPage = 'project';
            if (outgoingPage == '404') outgoingPage = 'error-404';


            updateScrollHandler()


            if (debug) console.log('Transition complete: ' + (performance.now() - startTime) + 'ms')


         }, transitionDuration)


         //


         b.classList.remove('view-projects')


         //


         if (incomingPage == 'index') intro()


      } // onContentLoaded()


      //


      // w.addEventListener('popstate', (e) => {

      //    if (e.state && e.state.page) {
      //       loadPage(e.state.page.replace('.php', ''))
      //    } else {
      //       location.reload()
      //    }

      // })


      w.addEventListener('popstate', () => location.reload())


   } // navigationHandler()

   function intro() {


      const preloader = d.getElementById('preloader')

      if (!preloader) return;
      if (firstLoadPage !== 'index') {
         preloader.classList.add('hide')
         setTimeout(() => preloader.remove(), 1500)
      } else {
         setTimeout(() => {
            preloader.classList.add('hide')
            b.classList.add('intro')
         }, 0)
         setTimeout(() => {
            preloader.remove()
            loadPage('home')
         }, 1000)
      }

   } 

   function initScene() {
         scene = Scene(() => {
            scene.startRender()
         })
   } 
   w.addEventListener('load', () => {
      initScene()
      if (b.getAttribute('data-current') == 'error-404') scene404 = Scene404()
      intro()
      w.scrollTo(0, 0)
   }) // window.load


}) // DOM Ready
