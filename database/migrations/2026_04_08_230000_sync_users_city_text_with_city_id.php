<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Keep users.city aligned with cities.name when city_id is set (matches registration + admin display).
     */
    public function up(): void
    {
        $driver = DB::getDriverName();

        if ($driver === 'sqlite') {
            DB::statement('
                UPDATE users
                SET city = (
                    SELECT c.name FROM cities c WHERE c.id = users.city_id
                )
                WHERE city_id IS NOT NULL
            ');
        } else {
            DB::statement('
                UPDATE users u
                INNER JOIN cities c ON c.id = u.city_id
                SET u.city = c.name
                WHERE u.city_id IS NOT NULL
            ');
        }
    }

    public function down(): void
    {
        //
    }
};
