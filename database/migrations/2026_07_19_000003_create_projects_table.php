<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category');            // branding, video, web, social
            $table->string('excerpt')->nullable();
            $table->string('client')->nullable();
            $table->string('year')->nullable();
            $table->string('image_path')->nullable();
            $table->text('description')->nullable();
            $table->json('services')->nullable();
            $table->text('result')->nullable();
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
