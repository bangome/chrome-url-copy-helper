from PIL import Image, ImageDraw
import math

def create_icon(size):
    # Create a new image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Define colors
    color1 = (102, 126, 234)  # #667eea
    color2 = (118, 75, 162)   # #764ba2
    
    # Create gradient effect by drawing multiple rectangles
    radius = int(size * 0.15)
    
    # Draw rounded rectangle background with solid color (average of gradient)
    avg_color = (
        (color1[0] + color2[0]) // 2,
        (color1[1] + color2[1]) // 2,
        (color1[2] + color2[2]) // 2,
        255
    )
    
    # Draw rounded rectangle
    draw.rounded_rectangle(
        [(0, 0), (size-1, size-1)],
        radius=radius,
        fill=avg_color
    )
    
    # Draw link icon in white
    center_x = size // 2
    center_y = size // 2
    link_size = int(size * 0.25)
    line_width = max(1, int(size * 0.08))
    
    # Draw two circles (chain links)
    # Left circle
    left_center = center_x - link_size // 2
    draw.ellipse(
        [
            left_center - link_size // 2,
            center_y - link_size // 2,
            left_center + link_size // 2,
            center_y + link_size // 2
        ],
        outline='white',
        width=line_width
    )
    
    # Right circle
    right_center = center_x + link_size // 2
    draw.ellipse(
        [
            right_center - link_size // 2,
            center_y - link_size // 2,
            right_center + link_size // 2,
            center_y + link_size // 2
        ],
        outline='white',
        width=line_width
    )
    
    # Connect the circles with lines
    # Top connection
    draw.line(
        [
            (left_center + link_size // 4, center_y - link_size // 3),
            (right_center - link_size // 4, center_y - link_size // 3)
        ],
        fill='white',
        width=line_width
    )
    
    # Bottom connection  
    draw.line(
        [
            (left_center + link_size // 4, center_y + link_size // 3),
            (right_center - link_size // 4, center_y + link_size // 3)
        ],
        fill='white',
        width=line_width
    )
    
    # Save the image
    img.save(f'icon{size}.png')
    print(f'Created icon{size}.png')

# Check if PIL is available
try:
    # Generate all icon sizes
    create_icon(16)
    create_icon(48)
    create_icon(128)
    print('All icons generated successfully!')
except ImportError:
    print('PIL/Pillow is required. Install with: pip install Pillow')
except Exception as e:
    print(f'Error: {e}')