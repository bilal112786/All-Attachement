<?php

return [

    'chairman_image_url' => env('ATI_CHAIRMAN_IMAGE', '/images/chairman.svg'),

    'why_choose_us_image_url' => env('ATI_WHY_CHOOSE_IMAGE', '/images/why-choose-us.svg'),

    /*
     * Navbar logo next to “ATI”. Set ATI_NAV_LOGO in .env to a public path (e.g. /images/my-logo.png)
     * or full URL. Set to empty string to hide the image and show text only.
     */
    'nav_logo_url' => env('ATI_NAV_LOGO', '/images/ati-nav-logo.svg'),

    /*
     * New members get this category (must exist in student_categories, leadership_role null).
     */
    'default_student_category_name' => env('ATI_DEFAULT_STUDENT_CATEGORY', 'User'),

    /*
     * Office badges for categories marked president / vice_president.
     */
    'leadership' => [
        'president' => [
            'title_ur' => 'صدر',
            'title_en' => 'Sadr',
            'tag' => 'Sadr',
        ],
        'vice_president' => [
            'title_ur' => 'نائب صدر',
            'title_en' => 'Nayb Sadr',
            'tag' => 'Nayb Sadr',
        ],
    ],

];
