
    window.addEventListener('load', function () {
      function runLoader() {
        if (typeof gsap === 'undefined' || typeof SplitText === 'undefined' || typeof CustomEase === 'undefined') {
          setTimeout(runLoader, 50);
          return;
        }

        gsap.registerPlugin(SplitText, CustomEase);
        CustomEase.create("hop", ".8, 0, .3, 1");

        function splitTextElements(selector, type, addFirstChar) {
          document.querySelectorAll(selector).forEach(function (el) {
            var split = new SplitText(el, {
              type: type || "words,chars",
              wordsClass: "word",
              charsClass: "char"
            });
            if ((type || "").includes("chars")) {
              split.chars.forEach(function (char, idx) {
                var original = char.textContent;
                char.innerHTML = '<span>' + original + '</span>';
                if (addFirstChar && idx === 0) {
                  char.classList.add("first-char");
                }
              });
            }
          });
        }

        splitTextElements(".main-loader-intro-title h1", "words, chars", true);
        splitTextElements(".main-loader-outro-title h1", "words, chars", false);
        splitTextElements(".main-loader-tag p", "words", false);

        var isMobile = window.innerWidth <= 1000;

        gsap.set([
          ".main-loader-split-overlay .main-loader-intro-title .first-char span",
          ".main-loader-split-overlay .main-loader-outro-title .char span"
        ], { y: "0%" });

        gsap.set(".main-loader-split-overlay .main-loader-intro-title .first-char", {
          x: isMobile ? "7.5rem" : "18rem",
          y: isMobile ? "-1rem" : "-2.75rem",
          fontWeight: "900",
          scale: 0.75,
        });

        gsap.set(".main-loader-split-overlay .main-loader-outro-title .char", {
          x: isMobile ? "-3rem" : "-8rem",
          fontSize: isMobile ? "6rem" : "14rem",
          fontWeight: 500,
        });

        var tl = gsap.timeline({ defaults: { ease: "hop" } });
        var tags = gsap.utils.toArray(".main-loader-tag");

        // Tags slide in
        tags.forEach(function (tag, index) {
          tl.to(tag.querySelectorAll("p .word"), { y: "0%", duration: 0.75 }, 0.5 + index * 0.1);
        });

        // Main animation sequence
        tl.to(".main-loader-preloader .main-loader-intro-title .char span", {
          y: "0%", duration: 0.75, stagger: 0.05,
        }, 0.5)
        .to(".main-loader-preloader .main-loader-intro-title .char:not(.first-char) span", {
          y: "100%", duration: 0.75, stagger: 0.05,
        }, 2)
        .to(".main-loader-preloader .main-loader-outro-title .char span", {
          y: "0%", duration: 0.75, stagger: 0.075,
        }, 2.5)
        .to(".main-loader-preloader .main-loader-intro-title .first-char", {
          x: isMobile ? "9rem" : "21.25rem", duration: 1
        }, 3.5)
        .to(".main-loader-preloader .main-loader-outro-title .char", {
          x: isMobile ? "-3rem" : "-8rem", duration: 1
        }, 3.5)
        .to(".main-loader-preloader .main-loader-intro-title .first-char", {
          x: isMobile ? "7.5rem" : "18rem",
          y: isMobile ? "-1rem" : "-2.75rem",
          fontWeight: "900",
          scale: 0.75,
          duration: 0.75,
        }, 4.5)
        .to(".main-loader-preloader .main-loader-outro-title .char", {
          x: isMobile ? "-3rem" : "-8rem",
          fontSize: isMobile ? "6rem" : "14rem",
          fontWeight: "500",
          duration: 0.75,
          onComplete: function () {
            gsap.set(".main-loader-preloader", {
              clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
            });
            gsap.set(".main-loader-split-overlay", {
              clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
            });
          }
        }, 4.5);

        // Tags slide out
        tags.forEach(function (tag, index) {
          tl.to(tag.querySelectorAll("p .word"), { y: "100%", duration: 0.75 }, 5.5 + index * 0.1);
        });

        // Final reveal — loader panels split apart, website underneath is shown
        tl.to([".main-loader-preloader", ".main-loader-split-overlay"], {
          y: function (i) { return i === 0 ? "-50%" : "50%"; },
          duration: 1,
        }, 6)
        // Clean up loader elements from DOM after animation completes
        .add(function () {
          var pre = document.querySelector(".main-loader-preloader");
          var spl = document.querySelector(".main-loader-split-overlay");
          var tag = document.querySelector(".main-loader-tags-overlay");
          if (pre) pre.remove();
          if (spl) spl.remove();
          if (tag) tag.remove();
          document.body.classList.remove("loader-active");
        }, 7.1);
      }

      runLoader();
    });