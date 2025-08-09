(function(){
  const css = `
#cookie-consent-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.3);
  backdrop-filter: blur(5px);
  z-index: 99998;
}

#cookie-consent-banner {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  padding: 20px;
  box-shadow: 0 3px 30px rgba(0,0,0,0.16);
  border-radius: 10px;
  max-width: 800px;
  width: calc(100% - 40px);
  color: #000;
  z-index: 99999;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

#cookie-consent-banner h3 {
  font-size: 24px;
  margin-bottom: 15px;
}

#cookie-consent-banner p {
  font-size: 16px;
  margin-bottom: 20px;
  max-width: 600px;
}

.cookie-consent-checkbox {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
}

.custom-checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid #000;
  border-radius: 4px;
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
  cursor: pointer;
  position: relative;
}

.custom-checkbox::after {
  content: "";
  position: absolute;
  left: 4px;
  top: 0px;
  width: 6px;
  height: 12px;
  border: solid black;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.cookie-consent-checkbox:checked + .custom-checkbox::after {
  opacity: 1;
}

#cookie-consent-banner label {
  cursor: pointer;
  user-select: none;
  font-size: 16px;
  display: flex;
  align-items: center;
  margin: 5px 10px;
  background-color: #fff;
  color: #000;
}

.cookie-consent-options {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
  width: 100%;
  max-width: 700px;
}

.cookie-consent-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  width: 100%;
  max-width: 700px;
}

.cookie-consent-buttons button {
  width: 150px;
  height: 40px;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}
.cookie-consent-buttons button:nth-of-type(1) { background-color: #000; }
.cookie-consent-buttons button:nth-of-type(2) { background-color: #1A0D60; }
.cookie-consent-buttons button:nth-of-type(3) { background-color: #4E38C7; }
`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}

  if (localStorage.getItem('consentMode') === null) {
    gtag('consent', 'default', {
      'functionality_storage': 'denied',
      'security_storage': 'denied',
      'ad_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied',
      'analytics_storage': 'denied',
      'personalization_storage': 'denied'
    });
  } else {
    gtag('consent', 'default', JSON.parse(localStorage.getItem('consentMode')));
  }

  window.addEventListener("load", function(){
    const html = `
    <div id="cookie-consent-backdrop"></div>
    <div id="cookie-consent-banner">
        <h3>This website uses cookies</h3>
        <p>We use cookies to personalise content and ads, to provide social media features and to analyse our traffic.</p>
        <div class="cookie-consent-options">
          <label>
            <input id="consent-necessary" class="cookie-consent-checkbox" type="checkbox" checked disabled>
            <span class="custom-checkbox"></span>
            Necessary
          </label>
          <label>
            <input id="consent-analytics" class="cookie-consent-checkbox" type="checkbox" checked>
            <span class="custom-checkbox"></span>
            Analytics
          </label>
          <label>
            <input id="consent-marketing" class="cookie-consent-checkbox" type="checkbox" checked>
            <span class="custom-checkbox"></span>
            Marketing
          </label>
          <label>
            <input id="consent-preferences" class="cookie-consent-checkbox" type="checkbox" checked>
            <span class="custom-checkbox"></span>
            Preferences
          </label>
        </div>
        <div class="cookie-consent-buttons">
          <button id="reject-all">Reject All</button>
          <button id="accept-some">Accept Selection</button>
          <button id="accept-all">Accept All</button>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.body.style.overflow = "hidden";

    function setConsent(c){
      const consentMode = {
        'ad_storage': c.marketing ? 'granted' : 'denied',
        'analytics_storage': c.analytics ? 'granted' : 'denied',
        'ad_user_data': c.marketing ? 'granted' : 'denied',
        'ad_personalization': c.preferences ? 'granted' : 'denied',
        'functionality_storage': c.necessary ? 'granted' : 'denied',
        'personalization_storage': c.preferences ? 'granted' : 'denied',
        'security_storage': c.necessary ? 'granted' : 'denied',
      };
      gtag('consent', 'update', consentMode);
      localStorage.setItem('consentMode', JSON.stringify(consentMode));
    }

    function closeBanner(){
      document.getElementById("cookie-consent-banner").remove();
      document.getElementById("cookie-consent-backdrop").remove();
      document.body.style.overflow = "";
    }

    document.getElementById("accept-all").addEventListener("click", ()=>{
      setConsent({necessary:true,analytics:true,preferences:true,marketing:true});
      closeBanner();
    });
    document.getElementById("accept-some").addEventListener("click", ()=>{
      setConsent({
        necessary:true,
        analytics:document.getElementById("consent-analytics").checked,
        preferences:document.getElementById("consent-preferences").checked,
        marketing:document.getElementById("consent-marketing").checked
      });
      closeBanner();
    });
    document.getElementById("reject-all").addEventListener("click", ()=>{
      setConsent({necessary:true,analytics:false,preferences:false,marketing:false});
      closeBanner();
    });
  });
})();
