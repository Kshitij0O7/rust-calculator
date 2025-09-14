// Calculator operations
#[tauri::command]
fn calculate(expression: &str) -> Result<f64, String> {
    // Simple calculator that handles basic operations
    let expression = expression.trim();
    
    if expression.is_empty() {
        return Err("Empty expression".to_string());
    }
    
    // Parse and evaluate the expression
    match evaluate_expression(expression) {
        Ok(result) => Ok(result),
        Err(e) => Err(format!("Error: {}", e)),
    }
}

fn evaluate_expression(expr: &str) -> Result<f64, String> {
    // Remove spaces
    let expr = expr.replace(" ", "");
    
    // Handle basic operations: +, -, *, /
    if let Some(pos) = find_operator(&expr, &['+', '-']) {
        let left = &expr[..pos];
        let right = &expr[pos + 1..];
        let operator = expr.chars().nth(pos).unwrap();
        
        let left_val = if left.is_empty() { 0.0 } else { evaluate_expression(left)? };
        let right_val = evaluate_expression(right)?;
        
        return match operator {
            '+' => Ok(left_val + right_val),
            '-' => Ok(left_val - right_val),
            _ => Err("Invalid operator".to_string()),
        };
    }
    
    if let Some(pos) = find_operator(&expr, &['*', '/']) {
        let left = &expr[..pos];
        let right = &expr[pos + 1..];
        let operator = expr.chars().nth(pos).unwrap();
        
        let left_val = evaluate_expression(left)?;
        let right_val = evaluate_expression(right)?;
        
        return match operator {
            '*' => Ok(left_val * right_val),
            '/' => {
                if right_val == 0.0 {
                    Err("Division by zero".to_string())
                } else {
                    Ok(left_val / right_val)
                }
            }
            _ => Err("Invalid operator".to_string()),
        };
    }
    
    // If no operators found, try to parse as number
    expr.parse::<f64>().map_err(|_| "Invalid number".to_string())
}

fn find_operator(expr: &str, operators: &[char]) -> Option<usize> {
    let mut paren_count = 0;
    
    for (i, c) in expr.char_indices().rev() {
        match c {
            ')' => paren_count += 1,
            '(' => paren_count -= 1,
            _ => {
                if paren_count == 0 && operators.contains(&c) {
                    return Some(i);
                }
            }
        }
    }
    None
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![calculate])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
