<?php

namespace Tests\Feature\Auth;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_screen_can_be_rendered(): void
    {
        $response = $this->get('/register');

        $response->assertStatus(200);
    }

    public function test_new_users_can_register(): void
    {
        Storage::fake('public');

        $photo = UploadedFile::fake()->image('profile.jpg', 80, 80);

        $response = $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'phone' => '03099887766',
            'city' => 'Karachi',
            'password' => 'password',
            'password_confirmation' => 'password',
            'profile_photo' => $photo,
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('ati.home', absolute: false));
    }
}