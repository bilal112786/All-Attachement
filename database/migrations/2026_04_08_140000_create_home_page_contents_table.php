<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('home_page_contents', function (Blueprint $table) {
            $table->id();
            $table->string('chairman_title');
            $table->text('chairman_body')->nullable();
            $table->string('chairman_image_path')->nullable();
            $table->string('why_choose_badge');
            $table->string('why_choose_badge_number', 8);
            $table->string('why_choose_kicker');
            $table->string('why_choose_heading');
            $table->text('why_choose_paragraph');
            $table->string('why_choose_image_path')->nullable();
            $table->json('why_choose_features')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('home_page_contents');
    }
};
