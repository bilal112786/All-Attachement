<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('city_id')->nullable()->after('institution')->constrained()->nullOnDelete();
            $table->foreignId('student_category_id')->nullable()->after('city_id')->constrained('student_categories')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('student_category_id');
            $table->dropConstrainedForeignId('city_id');
        });
    }
};
