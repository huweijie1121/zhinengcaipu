// 智能菜谱生成函数
async function generateRecipe() {
    const ingredients = document.getElementById('ingredientsInput').value;
    
    if (!ingredients) {
        alert('请输入您有的食材');
        return;
    }

    // 显示加载中
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('recipeResult').classList.add('hidden');

    try {
        // 调用后端API
        const response = await fetch('/api/generate-recipe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ingredients: ingredients,
                cookingTime: '30分钟',
                healthGoals: '均衡营养'
            })
        });

        const recipe = await response.json();
        
        // 显示结果
        displayRecipe(recipe);
        
    } catch (error) {
        console.error('生成失败:', error);
        alert('菜谱生成失败，请稍后重试');
    } finally {
        document.getElementById('loading').classList.add('hidden');
    }
}

// 显示菜谱结果
function displayRecipe(recipe) {
    const resultDiv = document.getElementById('recipeResult');
    
    resultDiv.innerHTML = `
        <div class="recipe-card">
            <h2>${recipe.name}</h2>
            <p><strong>🥗 营养特点：</strong>${recipe.nutritionSummary || '均衡营养'}</p>
            <p><strong>⏱️ 烹饪时间：</strong>${recipe.cookingTime || '约30分钟'}</p>
            
            <h3>📝 食材清单：</h3>
            <ul class="ingredient-list">
                ${recipe.ingredients.map(item => 
                    `<li>${item.name} - ${item.amount}</li>`
                ).join('')}
            </ul>
            
            <h3>👨‍🍳 烹饪步骤：</h3>
            <ol>
                ${recipe.steps.map(step => 
                    `<li>${step}</li>`
                ).join('')}
            </ol>
            
            ${recipe.tips ? `<p><strong>💡 小贴士：</strong>${recipe.tips}</p>` : ''}
        </div>
    `;
    
    resultDiv.classList.remove('hidden');
}