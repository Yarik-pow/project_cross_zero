const c = document.querySelectorAll('.container')
const left_imgs = document.querySelectorAll('#left-imgs')
const modal = document.querySelector('#modal')
const modal1 = document.querySelector('#modal1')
const modalContent = document.querySelector('.modal-content')
const close_img = document.querySelector('#close-img')
const close_img1 = document.querySelector('#close-img1')
const root = document.querySelector('#root')
const blueText = document.querySelector('.blue')
const redText = document.querySelector('.red')


let count = 0;
let png = null;
let cross = 'http://127.0.0.1:5500/krestik.png'
let zero = 'http://127.0.0.1:5500/nolik.png'


function clickEd(elem, png) {
	if(elem.children.length < 1) {
		const img = document.createElement('img')
		img.setAttribute('src', png)
		elem.append(img)
	}
	if (
		c[0].querySelector('img') &&
		c[1].querySelector('img') &&
		c[2].querySelector('img')
	) {
		if (
			(c[0].querySelector('img').src === cross &&
				c[1].querySelector('img').src === cross &&
				c[2].querySelector('img').src === cross) ||
			(c[0].querySelector('img').src === zero &&
				c[1].querySelector('img').src === zero &&
				c[2].querySelector('img').src === zero)
		) {
			png_img = c[0].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[3].querySelector('img') &&
		c[4].querySelector('img') &&
		c[5].querySelector('img')
	) {
		if (
			(c[3].querySelector('img').src === cross &&
				c[4].querySelector('img').src === cross &&
				c[5].querySelector('img').src === cross) ||
			(c[3].querySelector('img').src === zero &&
				c[4].querySelector('img').src === zero &&
				c[5].querySelector('img').src === zero)
		){
			png_img = c[3].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[6].querySelector('img') &&
		c[7].querySelector('img') &&
		c[8].querySelector('img')
	) {
		if (
			(c[6].querySelector('img').src === cross &&
				c[7].querySelector('img').src === cross &&
				c[8].querySelector('img').src === cross) ||
			(c[6].querySelector('img').src === zero &&
				c[7].querySelector('img').src === zero &&
				c[8].querySelector('img').src === zero)
		){
			png_img = c[6].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[0].querySelector('img') &&
		c[3].querySelector('img') &&
		c[6].querySelector('img')
	) {
		if (
			(c[0].querySelector('img').src === cross &&
				c[3].querySelector('img').src === cross &&
				c[6].querySelector('img').src === cross) ||
			(c[0].querySelector('img').src === zero &&
				c[3].querySelector('img').src === zero &&
				c[6].querySelector('img').src === zero)
		){
			png_img = c[3].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[1].querySelector('img') &&
		c[4].querySelector('img') &&
		c[7].querySelector('img')
	) {
		if (
			(c[1].querySelector('img').src === cross &&
				c[4].querySelector('img').src === cross &&
				c[7].querySelector('img').src === cross) ||
			(c[1].querySelector('img').src === zero &&
				c[4].querySelector('img').src === zero &&
				c[7].querySelector('img').src === zero)
		){
			png_img = c[1].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[2].querySelector('img') &&
		c[5].querySelector('img') &&
		c[8].querySelector('img')
	) {
		if (
			(c[2].querySelector('img').src === cross &&
				c[5].querySelector('img').src === cross &&
				c[8].querySelector('img').src === cross) ||
			(c[2].querySelector('img').src === zero &&
				c[5].querySelector('img').src === zero &&
				c[8].querySelector('img').src === zero)
		){
			png_img = c[2].querySelector('img').src
			openModal(png_img)
			
		}
	} 
	if (
		c[0].querySelector('img') &&
		c[4].querySelector('img') &&
		c[8].querySelector('img')
	) {
		if (
			(c[0].querySelector('img').src === cross &&
				c[4].querySelector('img').src === cross &&
				c[8].querySelector('img').src === cross) ||
			(c[0].querySelector('img').src === zero &&
				c[4].querySelector('img').src === zero &&
				c[8].querySelector('img').src === zero)
		){
			png_img = c[4].querySelector('img').src
			openModal(png_img)
		}
	} 
	if (
		c[2].querySelector('img') &&
		c[4].querySelector('img') &&
		c[6].querySelector('img')
	) {
		if (
			(c[2].querySelector('img').src === cross &&
				c[4].querySelector('img').src === cross &&
				c[6].querySelector('img').src === cross) ||
			(c[2].querySelector('img').src === zero &&
				c[4].querySelector('img').src === zero &&
				c[6].querySelector('img').src === zero)
		){
			png_img = c[2].querySelector('img').src
			openModal(png_img)
			
		}
	} 
	if (
		c[0].querySelector('img') &&
		c[1].querySelector('img') &&
		c[2].querySelector('img') &&
		c[3].querySelector('img') &&
		c[4].querySelector('img') &&
		c[5].querySelector('img') &&
		c[6].querySelector('img') &&
		c[7].querySelector('img') &&
		c[8].querySelector('img')
	) {
		drawModal()
	}
	
}


for (let left_img of left_imgs) {
	left_img.addEventListener('click', event => {
		count++
		count === 1 ? png = event.target.src : ''
		if(event.target === left_imgs[0]) {
			left_imgs[1].style.pointerEvents = 'none'
			left_imgs[1].style.opacity = '0.3'
		} else {
			left_imgs[0].style.pointerEvents = 'none'
			left_imgs[0].style.opacity = '0.3'
		}		
	})	
}

for (let elem of c) {
	elem.addEventListener('click', event => {
		png ? clickEd(event.target, png) : ' '
		try {
		if (left_imgs[1]) {
			if (elem.firstElementChild.src === zero) {
				png = cross
				left_imgs[1].style.pointerEvents = 'none'
				left_imgs[1].style.opacity = '0.3'

				left_imgs[0].style.pointerEvents = 'auto'
				left_imgs[0].style.opacity = '1'
			}
		}
		if (left_imgs[0]) {
			if (elem.firstElementChild.src === cross) {
				png = zero
				left_imgs[0].style.pointerEvents = 'none'
				left_imgs[0].style.opacity = '0.3'

				left_imgs[1].style.pointerEvents = 'auto'
				left_imgs[1].style.opacity = '1'
			}
		}
		}
		catch(TypeError) {
			alert('Пожалуйста, выберите знак')
		}
	})
}

function openModal(png_img) {
	if(png_img === cross) {
		modalContent.style.backgroundColor = '#ff180059'
		blueText.remove()
	}
	if(png_img === zero) {
		modalContent.style.backgroundColor = '#00b8ff8c'
		redText.remove()
	}
	if (modal1.style.display === 'flex') {
		modal.style.display = 'none'
	} else {
		modal.style.display = 'flex'
	}
}

function drawModal() {
	if (modal.style.display === 'flex') {
		modal1.style.display = 'none'
	} else {
		modal1.style.display = 'flex'
	}
}

function closeModal() {
	modal.style.display = 'none'
	left_imgs[0].style.pointerEvents = 'auto'
	left_imgs[0].style.opacity = '1'
	left_imgs[1].style.pointerEvents = 'auto'
	left_imgs[1].style.opacity = '1'
	for (let use of c) {
		use.replaceChildren()
	}
	count = 0
	png = null
	modalContent.prepend(blueText, redText)

}

function closeModal1() {
	modal1.style.display = 'none'
	left_imgs[0].style.pointerEvents = 'auto'
	left_imgs[0].style.opacity = '1'
	left_imgs[1].style.pointerEvents = 'auto'
	left_imgs[1].style.opacity = '1'
	for (let use of c) {
		use.replaceChildren()
	}
	count = 0
	png = null
}

close_img.addEventListener('click', e => {
	if (e.target === close_img) {
		closeModal()
	}
})

close_img1.addEventListener('click', e => {
	if (e.target === close_img1) {
		closeModal1()
	}
})

