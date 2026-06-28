   // 获取DOM元素
	    const form = document.getElementById('clubForm'); // 表单元素
	    const tips = document.querySelectorAll('.tip'); // 所有错误提示元素
	    const successModal = document.getElementById('successModal'); // 成功弹窗
	    const closeModal = document.getElementById('closeModal'); // 弹窗关闭按钮
	 
	    // 关闭弹窗事件监听
	    closeModal.addEventListener('click', function(){
	        successModal.style.display = 'none';
	    });
	
	    // 表单提交事件监听
	    form.addEventListener('submit', function(e) {
	        e.preventDefault(); // 阻止表单默认提交行为
	        tips.forEach(tip => tip.style.display = 'none'); // 隐藏所有错误提示
	
	        // 获取所有表单值
	        const name = document.getElementById('name').value.trim(); // 姓名（去除首尾空格）
	        const studentId = document.getElementById('studentId').value.trim(); // 学号
	        const gender = document.querySelector('input[name="gender"]:checked').value; // 性别
	        const club = document.getElementById('club').value; // 意向社团
	        const intro = document.getElementById('intro').value.trim() || '未填写'; // 自我介绍（默认值）
	        const avatarFile = document.getElementById('avatar').files[0]; // 头像文件
	        // 处理头像预览HTML
	        let avatarHtml = '未上传头像';
	        if(avatarFile){
	            const avatarUrl = URL.createObjectURL(avatarFile); // 创建本地预览URL
	            avatarHtml = `<img src="${avatarUrl}" class="avatar-preview">`;
	        }
	
	        // 表单验证状态标记
	        let isOk = true;
	
	        // 1. 姓名验证：不能为空
	        if (name === '') {
	            document.getElementById('nameTip').style.display = 'block';
	            isOk = false;
	        }
	
	        // 2. 学号验证：8位数字正则
	        const idReg = /^\d{8}$/;
	        if (!idReg.test(studentId)) {
	            document.getElementById('idTip').style.display = 'block';
	            isOk = false;
	        }
	
	        // 3. 社团验证：不能为空
	        if (club === '') {
	            document.getElementById('clubTip').style.display = 'block';
	            isOk = false;
	        }
	
	// ========== 任务3：表单验证与交互逻辑（学生需完善 ） ==========
	// 所有验证通过后展示成功弹窗
	
			// 1. getElementById 获取dom弹窗信息展示区
			const successModal = document.getElementById('successModal')
			const infoDisplay = document.getElementById('infoDisplay')
	        // 2. 如果验证通过，拼接要显示的报名信息HTML
			if(isOk){
				const info = `
				    <div class="info-item"><span class="info-item">姓名：</span>${name}</div>
				    <div class="info-item"><span class="info-item">学号：</span>${studentId}</div>
				    <div class="info-item"><span class="info-item">性别：</span>${gender}</div>
				    <div class="info-item"><span class="info-item">意向社团：</span>${club}</div>
				    <div class="info-item"><span class="info-item">自我介绍：</span>${intro}</div>
				    <div class="info-item"><span class="info-item">头像：</span>${avatarHtml}</div>
				  `
			
			// 3. innerHTML 写入 插入信息到弹窗并显示弹窗，并将style.display 设置为 flex 
			infoDisplay.innerHTML = info
			successModal.style.display = 'flex'
	            
	            // 可选：提交后重置表单（当前注释掉，如需启用可取消注释）
	            // form.reset();
	
	            // 可选：自动关闭弹窗（当前注释掉，如需启用可取消注释）
	            // setTimeout(() => {
	            // 	successModal.style.display = 'none';
	            // }, 5000);
			}
	    });