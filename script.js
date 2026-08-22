/* =====================================================
   MAHAKRISH EVENTS
   COMPLETE SINGLE SCRIPT.JS
   OLD WEBSITE + OWNER IMAGE UPLOAD
===================================================== */


/* =====================================================
   SUPABASE
===================================================== */

const SUPABASE_URL =
    "https://csafhcrijfxgstbdbypw.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_3-NkSL6jvD3H9y_RwdV0dg_KZzAUAAQ";

let supabaseClient = null;
let supabaseReady = false;


/* =====================================================
   LOAD SUPABASE
===================================================== */

(function loadSupabase() {

    function startSupabase() {

        if (!window.supabase) {
            return;
        }

        supabaseClient =
            window.supabase.createClient(
                SUPABASE_URL,
                SUPABASE_KEY
            );

        supabaseReady = true;

        loadUploadedImages();

    }


    if (window.supabase) {

        startSupabase();

        return;

    }


    const script =
        document.createElement("script");

    script.src =
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

    script.onload =
        startSupabase;

    document.head.appendChild(script);

})();



/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu() {

    const menu =
        document.querySelector(".nav-links");

    if (menu) {

        menu.classList.toggle("active");

    }

}



/* =====================================================
   SERVICE DATA
   ORIGINAL WEBSITE IMAGES KEPT
===================================================== */

const serviceData = {

    Thoranam: {

        title: "THORANAM",

        description:
            "Elegant décor inspired by Indian traditions, blended with contemporary styling.",

        images: [

            "images/thoranam/1.jpeg",
            "images/thoranam/2.jpeg",
            "images/thoranam/3.jpeg"

        ]

    },


    Sandadi: {

        title: "SANDADI",

        description:
            "Bringing people together with warmth, joy and beautifully planned celebrations.",

        images: [

            "images/sandadi/1.jpeg",
            "images/sandadi/2.jpeg",
            "images/sandadi/3.jpeg"

        ]

    },


    Sambaram: {

        title: "SAMBARAM",

        description:
            "Creating vibrant festive experiences filled with colour, tradition and joy.",

        images: [

            "images/sambaram/1.jpeg",
            "images/sambaram/2.jpeg",
            "images/sambaram/3.jpeg"

        ]

    },


    Sannaayi: {

        title: "SANNAAYI",

        description:
            "Music, performances and entertainment that bring energy to your celebration.",

        images: [

            "images/sannaayi/1.jpeg",
            "images/sannaayi/2.jpeg",
            "images/sannaayi/3.jpeg"

        ]

    }

};



/* =====================================================
   CURRENT SERVICE
===================================================== */

let currentService = null;
let currentImageIndex = 0;



/* =====================================================
   SHOW SERVICE
===================================================== */

function showService(serviceName) {

    const service =
        serviceData[serviceName];

    if (!service) {
        return;
    }

    currentService =
        serviceName;

    currentImageIndex = 0;


    const title =
        document.getElementById("popupTitle");

    const description =
        document.getElementById(
            "popupDescription"
        );


    if (title) {

        title.textContent =
            service.title;

    }


    if (description) {

        description.textContent =
            service.description;

    }


    updatePopupImage();


    const popup =
        document.getElementById(
            "servicePopup"
        );


    if (popup) {

        popup.classList.add("active");

    }


    document.body.style.overflow =
        "hidden";

}



/* =====================================================
   UPDATE POPUP IMAGE
===================================================== */

function updatePopupImage() {

    if (!currentService) {
        return;
    }


    const service =
        serviceData[currentService];

    const image =
        document.getElementById(
            "popupImage"
        );

    const counter =
        document.getElementById(
            "imageCounter"
        );


    if (!service || !image) {
        return;
    }


    if (
        !service.images ||
        service.images.length === 0
    ) {

        image.style.display =
            "none";

        if (counter) {
            counter.textContent = "";
        }

        return;

    }


    if (
        currentImageIndex < 0 ||
        currentImageIndex >=
        service.images.length
    ) {

        currentImageIndex = 0;

    }


    image.style.display =
        "block";


    image.src =
        service.images[
            currentImageIndex
        ];


    image.alt =
        service.title +
        " event";


    if (counter) {

        counter.textContent =
            (currentImageIndex + 1)
            +
            " / "
            +
            service.images.length;

    }

}



/* =====================================================
   NEXT IMAGE
===================================================== */

function nextImage() {

    if (!currentService) {
        return;
    }


    const service =
        serviceData[currentService];


    if (
        !service ||
        service.images.length === 0
    ) {
        return;
    }


    currentImageIndex++;


    if (
        currentImageIndex >=
        service.images.length
    ) {

        currentImageIndex = 0;

    }


    updatePopupImage();

}



/* =====================================================
   PREVIOUS IMAGE
===================================================== */

function previousImage() {

    if (!currentService) {
        return;
    }


    const service =
        serviceData[currentService];


    if (
        !service ||
        service.images.length === 0
    ) {
        return;
    }


    currentImageIndex--;


    if (currentImageIndex < 0) {

        currentImageIndex =
            service.images.length - 1;

    }


    updatePopupImage();

}



/* =====================================================
   CLOSE POPUP
===================================================== */

function closeService() {

    const popup =
        document.getElementById(
            "servicePopup"
        );


    if (popup) {

        popup.classList.remove(
            "active"
        );

    }


    document.body.style.overflow =
        "";

}



/* =====================================================
   CLICK OUTSIDE POPUP
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const popup =
            document.getElementById(
                "servicePopup"
            );


        if (
            popup &&
            event.target === popup
        ) {

            closeService();

        }

    }
);



/* =====================================================
   KEYBOARD CONTROLS
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeService();

        }


        if (
            event.key === "ArrowRight" &&
            currentService
        ) {

            nextImage();

        }


        if (
            event.key === "ArrowLeft" &&
            currentService
        ) {

            previousImage();

        }

    }
);


/* =====================================================
   CONTACT FORM → EMAILJS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm =
        document.getElementById("contactForm");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const eventType =
            document.getElementById("eventType").value.trim();

        const message =
            document.getElementById("message").value.trim();


        if (!name || !email || !eventType || !message) {

            alert(
                "Please fill in all the details."
            );

            return;
        }


        const templateParams = {

            name: name,

            email: email,

            eventType: eventType,

            message: message

        };


        const submitButton =
            contactForm.querySelector(
                'button[type="submit"], input[type="submit"]'
            );


        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent =
                "Sending...";

        }


        emailjs.send(
            "service_i46ns06",
            "template_o38z2jd",
            templateParams
        )
        .then(
            function () {

                alert(
                    "Thank you, " +
                    name +
                    "!\n\n" +
                    "Your enquiry has been sent successfully.\n\n" +
                    "Mahakrish Events will contact you soon."
                );

                contactForm.reset();

            },

            function (error) {

                console.error(
                    "EmailJS Error:",
                    error
                );

                alert(
                    "Sorry, your enquiry could not be sent.\n\n" +
                    "Please try again."
                );

            }
        )
        .finally(function () {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent =
                    "Send Enquiry";

            }

        });

    });

});

/* =====================================================
   CLOSE MOBILE MENU
===================================================== */

document
    .querySelectorAll(".nav-links a")
    .forEach(
        function(link) {

            link.addEventListener(
                "click",
                function() {

                    const menu =
                        document.querySelector(
                            ".nav-links"
                        );


                    if (menu) {

                        menu.classList.remove(
                            "active"
                        );

                    }

                }
            );

        }
    );



/* =====================================================
   OWNER PANEL
===================================================== */

function createOwnerPanel() {

    if (
        document.getElementById(
            "ownerPanel"
        )
    ) {
        return;
    }


    const panel =
        document.createElement("div");


    panel.id =
        "ownerPanel";


    panel.innerHTML = `

        <div class="owner-box">

            <button
                class="owner-close"
                onclick="closeOwnerPanel()">
                ×
            </button>


            <div class="owner-logo">
                MAHAKRISH <span>EVENTS</span>
            </div>


            <div id="loginArea">

                <h2>Owner Login</h2>

                <p>
                    Login to manage your event photos.
                </p>


                <input
                    id="ownerEmail"
                    type="email"
                    placeholder="Owner Email"
                >


                <input
                    id="ownerPassword"
                    type="password"
                    placeholder="Password"
                >


                <button
                    class="owner-gold-btn"
                    onclick="ownerLogin()">
                    Login
                </button>


                <p
                    id="loginMessage"
                    class="owner-message">
                </p>

            </div>


            <div
                id="uploadArea"
                style="display:none;"
            >

                <h2>Upload Image</h2>

                <p>
                    Add photos directly from your website.
                </p>


                <label>
                    Choose Category
                </label>


                <select id="uploadCategory">

                    <option value="thoranam">
                        Thoranam
                    </option>

                    <option value="sandadi">
                        Sandadi
                    </option>

                    <option value="sambaram">
                        Sambaram
                    </option>

                    <option value="sannaayi">
                        Sannaayi
                    </option>

                </select>


                <label
                    class="file-label">
                    📷 Choose Image
                </label>


                <input
                    id="imageFile"
                    type="file"
                    accept="image/*"
                >


                <p id="selectedImage">
                    No image selected
                </p>


                <button
                    class="owner-gold-btn"
                    onclick="uploadImage()">
                    Upload Image
                </button>


                <p
                    id="uploadMessage"
                    class="owner-message">
                </p>


                <button
                    class="owner-logout-btn"
                    onclick="ownerLogout()">
                    Logout
                </button>

            </div>

        </div>

    `;


    document.body.appendChild(panel);


    addOwnerStyles();


    const fileInput =
        document.getElementById(
            "imageFile"
        );


    if (fileInput) {

        fileInput.addEventListener(
            "change",
            function() {

                const selected =
                    document.getElementById(
                        "selectedImage"
                    );


                if (
                    selected &&
                    this.files &&
                    this.files.length > 0
                ) {

                    selected.textContent =
                        this.files[0].name;

                }
                else if (selected) {

                    selected.textContent =
                        "No image selected";

                }

            }
        );

    }

}



/* =====================================================
   OWNER BUTTON
===================================================== */

function createOwnerButton() {

    if (
        document.getElementById(
            "ownerButton"
        )
    ) {
        return;
    }


    const button =
        document.createElement(
            "button"
        );


    button.id =
        "ownerButton";


    button.innerHTML =
        "🔒 Owner";


    button.onclick =
        openOwnerPanel;


    document.body.appendChild(
        button
    );

}



/* =====================================================
   OPEN OWNER PANEL
===================================================== */

function openOwnerPanel() {

    createOwnerPanel();


    const panel =
        document.getElementById(
            "ownerPanel"
        );


    if (!panel) {
        return;
    }


    panel.classList.add(
        "owner-visible"
    );


    checkOwnerSession();

}



/* =====================================================
   CLOSE OWNER PANEL
===================================================== */

function closeOwnerPanel() {

    const panel =
        document.getElementById(
            "ownerPanel"
        );


    if (panel) {

        panel.classList.remove(
            "owner-visible"
        );

    }

}



/* =====================================================
   OWNER LOGIN
===================================================== */

async function ownerLogin() {

    if (!supabaseClient) {

        showLoginMessage(
            "Connecting to Supabase..."
        );

        return;

    }


    const emailElement =
        document.getElementById(
            "ownerEmail"
        );


    const passwordElement =
        document.getElementById(
            "ownerPassword"
        );


    const email =
        emailElement
            ? emailElement.value.trim()
            : "";


    const password =
        passwordElement
            ? passwordElement.value
            : "";


    if (!email || !password) {

        showLoginMessage(
            "Please enter email and password."
        );

        return;

    }


    showLoginMessage(
        "Logging in..."
    );


    try {

        const result =
            await supabaseClient.auth
                .signInWithPassword({

                    email: email,

                    password: password

                });


        if (result.error) {

            showLoginMessage(
                result.error.message
            );

            return;

        }


        showLoginMessage(
            "Login successful."
        );


        showUploadArea();

    }
    catch (error) {

        console.error(error);

        showLoginMessage(
            "Login failed. Please try again."
        );

    }

}



/* =====================================================
   CHECK OWNER SESSION
===================================================== */

async function checkOwnerSession() {

    if (!supabaseClient) {
        return;
    }


    try {

        const result =
            await supabaseClient.auth
                .getSession();


        if (
            result.data &&
            result.data.session
        ) {

            showUploadArea();

        }
        else {

            showLoginArea();

        }

    }
    catch (error) {

        showLoginArea();

    }

}



/* =====================================================
   SHOW LOGIN
===================================================== */

function showLoginArea() {

    const loginArea =
        document.getElementById(
            "loginArea"
        );


    const uploadArea =
        document.getElementById(
            "uploadArea"
        );


    if (loginArea) {

        loginArea.style.display =
            "block";

    }


    if (uploadArea) {

        uploadArea.style.display =
            "none";

    }

}



/* =====================================================
   SHOW UPLOAD
===================================================== */

function showUploadArea() {

    const loginArea =
        document.getElementById(
            "loginArea"
        );


    const uploadArea =
        document.getElementById(
            "uploadArea"
        );


    if (loginArea) {

        loginArea.style.display =
            "none";

    }


    if (uploadArea) {

        uploadArea.style.display =
            "block";

    }

}



/* =====================================================
   LOGIN MESSAGE
===================================================== */

function showLoginMessage(message) {

    const element =
        document.getElementById(
            "loginMessage"
        );


    if (element) {

        element.textContent =
            message;

    }

}



/* =====================================================
   UPLOAD IMAGE
   CATEGORY ISOLATED
===================================================== */

async function uploadImage() {

    if (!supabaseClient) {

        showUploadMessage(
            "Supabase is still loading..."
        );

        return;

    }


    const fileInput =
        document.getElementById(
            "imageFile"
        );


    const categoryElement =
        document.getElementById(
            "uploadCategory"
        );


    if (
        !fileInput ||
        !categoryElement
    ) {

        showUploadMessage(
            "Upload form not found."
        );

        return;

    }


    const category =
        categoryElement.value
            .trim()
            .toLowerCase();


    const file =
        fileInput.files &&
        fileInput.files[0];


    const allowedCategories = [

        "thoranam",
        "sandadi",
        "sambaram",
        "sannaayi"

    ];


    if (
        !allowedCategories.includes(
            category
        )
    ) {

        showUploadMessage(
            "Please choose a valid category."
        );

        return;

    }


    if (!file) {

        showUploadMessage(
            "Please choose an image first."
        );

        return;

    }


    if (
        !file.type.startsWith(
            "image/"
        )
    ) {

        showUploadMessage(
            "Please select an image file."
        );

        return;

    }


    if (
        file.size >
        10 * 1024 * 1024
    ) {

        showUploadMessage(
            "Image must be smaller than 10MB."
        );

        return;

    }


    showUploadMessage(
        "Uploading image..."
    );


    try {

        const safeName =
            file.name.replace(
                /[^a-zA-Z0-9.-]/g,
                "-"
            );


        const uniqueName =
            Date.now()
            +
            "-"
            +
            Math.random()
                .toString(36)
                .substring(2, 8)
            +
            "-"
            +
            safeName;


        /*
         * THIS IS THE IMPORTANT PART.
         *
         * Sandadi -> sandadi/filename
         * Sambaram -> sambaram/filename
         * Thoranam -> thoranam/filename
         * Sannaayi -> sannaayi/filename
         */

        const filePath =
            category +
            "/" +
            uniqueName;


        const uploadResult =
            await supabaseClient
                .storage
                .from("event-images")
                .upload(
                    filePath,
                    file,
                    {
                        cacheControl: "3600",

                        upsert: false,

                        contentType:
                            file.type
                    }
                );


        if (uploadResult.error) {

            showUploadMessage(
                uploadResult.error.message
            );

            return;

        }


        const publicUrl =
            supabaseClient
                .storage
                .from("event-images")
                .getPublicUrl(
                    filePath
                )
                .data
                .publicUrl;


        const serviceName =
            categoryToService(
                category
            );


        /*
         * ONLY ADD TO THE SELECTED
         * SERVICE GALLERY.
         */

        if (
            serviceData[serviceName] &&
            !serviceData[
                serviceName
            ].images.includes(
                publicUrl
            )
        ) {

            serviceData[
                serviceName
            ].images.push(
                publicUrl
            );

        }


        showUploadMessage(
            "Image uploaded successfully to "
            +
            serviceName
            +
            "."
        );


        fileInput.value = "";


        const selectedImage =
            document.getElementById(
                "selectedImage"
            );


        if (selectedImage) {

            selectedImage.textContent =
                "No image selected";

        }


        /*
         * If the selected gallery
         * is already open, show
         * the newly uploaded image.
         */

        if (
            currentService ===
            serviceName
        ) {

            currentImageIndex =
                serviceData[
                    serviceName
                ].images.length - 1;


            updatePopupImage();

        }

    }
    catch (error) {

        console.error(
            "Upload error:",
            error
        );


        showUploadMessage(
            "Upload failed. Please try again."
        );

    }

}



/* =====================================================
   CATEGORY → SERVICE
===================================================== */

function categoryToService(
    category
) {

    const map = {

        thoranam:
            "Thoranam",

        sandadi:
            "Sandadi",

        sambaram:
            "Sambaram",

        sannaayi:
            "Sannaayi"

    };


    return map[
        String(category)
            .trim()
            .toLowerCase()
    ];

}



/* =====================================================
   UPLOAD MESSAGE
===================================================== */

function showUploadMessage(
    message
) {

    const element =
        document.getElementById(
            "uploadMessage"
        );


    if (element) {

        element.textContent =
            message;

    }

}



/* =====================================================
   OWNER LOGOUT
===================================================== */

async function ownerLogout() {

    if (!supabaseClient) {
        return;
    }


    await supabaseClient.auth.signOut();


    showLoginArea();


    const email =
        document.getElementById(
            "ownerEmail"
        );


    const password =
        document.getElementById(
            "ownerPassword"
        );


    if (email) {
        email.value = "";
    }


    if (password) {
        password.value = "";
    }


    showLoginMessage(
        "Logged out."
    );

}



/* =====================================================
   LOAD SUPABASE IMAGES
   EACH FOLDER GOES TO ONE SERVICE ONLY
===================================================== */

async function loadUploadedImages() {

    if (!supabaseClient) {
        return;
    }


    const categories = [

        {
            folder: "thoranam",
            service: "Thoranam"
        },

        {
            folder: "sandadi",
            service: "Sandadi"
        },

        {
            folder: "sambaram",
            service: "Sambaram"
        },

        {
            folder: "sannaayi",
            service: "Sannaayi"
        }

    ];


    for (
        const category
        of categories
    ) {

        const service =
            serviceData[
                category.service
            ];


        if (!service) {
            continue;
        }


        try {

            const result =
                await supabaseClient
                    .storage
                    .from(
                        "event-images"
                    )
                    .list(
                        category.folder,
                        {
                            limit: 100,

                            sortBy: {

                                column:
                                    "created_at",

                                order:
                                    "asc"

                            }

                        }
                    );


            if (result.error) {

                console.log(
                    "Could not load " +
                    category.folder +
                    ":",
                    result.error.message
                );

                continue;

            }


            const files =
                result.data || [];


            files.forEach(
                function(file) {

                    if (
                        !file.name ||
                        file.name ===
                        ".emptyFolderPlaceholder"
                    ) {

                        return;

                    }


                    /*
                     * IMPORTANT:
                     * Build the URL using
                     * the CURRENT folder.
                     */

                    const path =
                        category.folder +
                        "/" +
                        file.name;


                    const publicUrl =
                        supabaseClient
                            .storage
                            .from(
                                "event-images"
                            )
                            .getPublicUrl(
                                path
                            )
                            .data
                            .publicUrl;


                    /*
                     * ONLY this service
                     * receives this image.
                     */

                    if (
                        !service.images.includes(
                            publicUrl
                        )
                    ) {

                        service.images.push(
                            publicUrl
                        );

                    }

                }
            );


        }
        catch (error) {

            console.error(
                "Could not load " +
                category.folder,
                error
            );

        }

    }

}



/* =====================================================
   OWNER PANEL STYLES
   DOES NOT CHANGE OLD WEBSITE
===================================================== */

function addOwnerStyles() {

    if (
        document.getElementById(
            "ownerStyles"
        )
    ) {

        return;

    }


    const style =
        document.createElement(
            "style"
        );


    style.id =
        "ownerStyles";


    style.textContent = `

        #ownerButton {

            position: fixed;

            top: 18px;

            left: 18px;

            z-index: 5000;

            background: #c59645;

            color: white;

            border: none;

            padding: 10px 17px;

            border-radius: 4px;

            font-family: Arial, sans-serif;

            font-weight: bold;

            cursor: pointer;

            box-shadow:
                0 5px 18px
                rgba(0,0,0,0.25);

        }


        #ownerButton:hover {

            background: #aa792b;

        }


        #ownerPanel {

            display: none;

            position: fixed;

            inset: 0;

            z-index: 6000;

            background:
                rgba(20,17,14,0.82);

            align-items: center;

            justify-content: center;

            padding: 20px;

        }


        #ownerPanel.owner-visible {

            display: flex;

        }


        .owner-box {

            position: relative;

            width: 100%;

            max-width: 480px;

            background: #fdfbf7;

            padding: 40px;

            border-radius: 7px;

            box-shadow:
                0 25px 70px
                rgba(0,0,0,0.5);

            font-family:
                Georgia,
                "Times New Roman",
                serif;

        }


        .owner-close {

            position: absolute;

            top: 12px;

            right: 15px;

            width: 35px;

            height: 35px;

            border: none;

            border-radius: 50%;

            background: #28231e;

            color: white;

            font-size: 22px;

            cursor: pointer;

        }


        .owner-logo {

            color: #28231e;

            font-size: 23px;

            font-weight: bold;

            letter-spacing: 1px;

            margin-bottom: 30px;

        }


        .owner-logo span {

            color: #c59645;

        }


        .owner-box h2 {

            color: #28231e;

            font-size: 32px;

            font-weight: normal;

            margin-bottom: 10px;

        }


        .owner-box p {

            color: #716b63;

            font-family: Arial, sans-serif;

            line-height: 1.6;

            margin-bottom: 18px;

        }


        .owner-box input,

        .owner-box select {

            width: 100%;

            padding: 14px;

            margin-bottom: 14px;

            border: 1px solid #d1c7b8;

            background: white;

            color: #28231e;

            border-radius: 3px;

            font-family: Arial, sans-serif;

            font-size: 14px;

            box-sizing: border-box;

        }


        .owner-box input:focus,

        .owner-box select:focus {

            outline: none;

            border-color: #c59645;

        }


        .owner-box label {

            display: block;

            color: #51493f;

            font-family: Arial, sans-serif;

            font-size: 13px;

            font-weight: bold;

            margin-bottom: 7px;

        }


        .owner-gold-btn {

            width: 100%;

            padding: 14px;

            border: none;

            background: #c59645;

            color: white;

            font-family: Arial, sans-serif;

            font-weight: bold;

            border-radius: 4px;

            cursor: pointer;

            margin-top: 5px;

        }


        .owner-gold-btn:hover {

            background: #aa792b;

        }


        .owner-logout-btn {

            width: 100%;

            padding: 12px;

            border: 1px solid #b9aa95;

            background: transparent;

            color: #705321;

            font-family: Arial, sans-serif;

            border-radius: 4px;

            cursor: pointer;

            margin-top: 12px;

        }


        .owner-message {

            min-height: 22px;

            color: #a7782c !important;

            font-size: 13px !important;

            margin-top: 12px;

        }


        #selectedImage {

            background: #f1ece3;

            padding: 10px;

            border-radius: 3px;

            font-size: 13px;

            word-break: break-word;

        }


        @media (max-width: 550px) {

            #ownerButton {

                top: 12px;

                left: 12px;

                padding: 8px 12px;

                font-size: 12px;

            }


            .owner-box {

                padding: 30px 20px;

            }

        }

    `;


    document.head.appendChild(
        style
    );

}



/* =====================================================
   START OWNER FEATURE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createOwnerButton();

        createOwnerPanel();

    }
);