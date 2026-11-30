F1GENZ.Index = {
	init: function(){
		this.slider();
		this.productTab();
		this.productBanner();
		if($(".section_index--fSale .section_index--fSale-body .section_index--fSale-body-data .product-item").length > 0) {
			F1GENZ.Helper.productSlider('.section_index--fSale .section_index--fSale-body .section_index--fSale-body-data', 2, 2, 1, 1, { autoplay: true, infinite: false }); 
		}
		if($('.section_index--blogs .section_index--blogs-body').length > 0){
			F1GENZ.Helper.productSlider('.section_index--blogs .section_index--blogs-body', 3, 3, 2, 1,{ infinite : true });
		}
	},
	slider: function(){
		F1GENZ.Helper.productSlider('.section_index--slider .section_index--slider-items', 1, 1, 1, 1, { autoplay: true, infinite: true, fade: true }); 
		$(window).on("scroll", function(){
			if($(this).scrollTop() > 0) $('.section_index--slider .section_index--slider-scrolldown').fadeOut();
			else $('.section_index--slider .section_index--slider-scrolldown').fadeIn();
		})
	},
	productTab: function(){
		$("body").on("click", ".section_index--group-tab-head ul li a", function(e){
			e.preventDefault();
			let currentTab = $(this).attr("data-tab");
			$(`.section_index--group-tab [data-tab="${currentTab}"]`).addClass("active").siblings().removeClass("active");
		})
	},
	productBanner: function(){
		$("body").on("click", ".section_index--product-banner-tab", function(){
			let currentTab = $(this).attr("data-tab");
			$(`.section_index--product-banner [data-tab="${currentTab}"]`).addClass("active").siblings().removeClass("active");
		})
	}
}
f1genzPS && F1GENZ.Index.init();