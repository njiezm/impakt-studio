<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Réalisations « mises en avant » sur la page d'accueil (gérées dans l'admin). */
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->boolean('featured')->default(false)->after('is_published');
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn('featured');
        });
    }
};
