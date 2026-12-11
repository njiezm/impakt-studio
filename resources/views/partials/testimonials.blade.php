{{--
    Témoignages clients (gérés dans l'admin > Témoignages).
    La section n'apparaît que s'il existe au moins un témoignage publié.
--}}
@if(isset($testimonials) && $testimonials->isNotEmpty())
<section class="testimonials-section py-5" aria-labelledby="testimonials-title">
    <div class="container py-5">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 mb-2 reveal">Ils en parlent</p>
            <h2 class="display-5 text-white reveal" id="testimonials-title">Ce que disent nos <span class="text-yellow">clients</span></h2>
        </div>

        <div class="row g-4 justify-content-center">
            @foreach($testimonials as $testimonial)
                <div class="col-md-6 col-lg-4">
                    <figure class="testimonial-card h-100 mb-0 reveal reveal-d{{ ($loop->index % 3) + 1 }}">
                        @if($testimonial->rating)
                            <div class="testimonial-stars mb-3" aria-label="Note : {{ $testimonial->rating }} sur 5">
                                @for($i = 1; $i <= 5; $i++)
                                    <i class="bi {{ $i <= $testimonial->rating ? 'bi-star-fill' : 'bi-star' }}" aria-hidden="true"></i>
                                @endfor
                            </div>
                        @endif
                        <blockquote class="mb-4">
                            <p class="text-white mb-0">« {{ $testimonial->content }} »</p>
                        </blockquote>
                        <figcaption class="d-flex align-items-center gap-3">
                            <span class="testimonial-avatar" aria-hidden="true">{{ $testimonial->initials }}</span>
                            <span>
                                <strong class="text-white d-block">{{ $testimonial->name }}</strong>
                                @if($testimonial->role)
                                    <small class="text-white-50">{{ $testimonial->role }}</small>
                                @endif
                            </span>
                        </figcaption>
                    </figure>
                </div>
            @endforeach
        </div>
    </div>
</section>

@once
@push('styles')
<style>
.testimonials-section { background: var(--c-dark-grey); }
.testimonial-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 20px;
    padding: 2rem;
}
.testimonial-card blockquote p { font-size: 1.05rem; line-height: 1.7; }
.testimonial-stars { color: var(--c-yellow); letter-spacing: 2px; }
.testimonial-avatar {
    width: 48px; height: 48px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--c-yellow);
    color: var(--c-black);
    font-family: var(--f-heading);
    font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center;
}
</style>
@endpush
@endonce
@endif
