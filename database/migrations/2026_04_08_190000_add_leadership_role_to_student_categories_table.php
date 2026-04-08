<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('student_categories', function (Blueprint $table) {
            $table->string('leadership_role', 32)->nullable()->after('name');
        });
    }

    public function down(): void
    {
        Schema::table('student_categories', function (Blueprint $table) {
            $table->dropColumn('leadership_role');
        });
    }
};
