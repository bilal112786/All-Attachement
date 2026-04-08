<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role', 32)->default('user')->after('password');
            $table->string('profile_photo_path')->nullable()->after('role');
            $table->string('phone', 32)->nullable()->after('profile_photo_path');
            $table->string('city')->nullable()->after('phone');
            $table->string('institution')->nullable()->after('city');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'role',
                'profile_photo_path',
                'phone',
                'city',
                'institution',
            ]);
        });
    }
};
